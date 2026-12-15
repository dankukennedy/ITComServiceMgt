import {
  BadRequestException,
  ConflictException,
  ForbiddenException,
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto.js';
import { UpdateUserDto } from './dto/update-user.dto.js';
import { PrismaService } from '../database/database.service.js';
import { Prisma, Role, Users } from '../../generated/prisma/index.js';
import { PasswordService } from '../password/password.service.js';
import { ActiveUser } from '../guard/auth.guard.js';

@Injectable()
export class UserService {
  constructor (
    private readonly passwordService: PasswordService,
    private readonly prisma: PrismaService,
  ) { }

  private buildScopeWhere(actor: ActiveUser): Prisma.UsersWhereInput {
    switch (actor.role) {
      case Role.SUPER_ADMIN:
        return {};

      case Role.ADMIN: {
        if (!actor.regionId) {
          throw new ForbiddenException('ADMIN has no assigned region');
        }
        return {
          OR: [
            { regionId: actor.regionId },
            {
              center: {
                district: {
                  regionId: actor.regionId,
                },
              },
            },
          ],
        };
      }

      case Role.MANAGER: {
        if (!actor.centerId) {
          throw new ForbiddenException('MANAGER has no assigned center');
        }
        return {
          centerId: actor.centerId,
        };
      }

      case Role.USER:
      default:
        return {
          id: actor.id,
        };
    }
  }

  private assertCanAssignTarget(actor: ActiveUser, dto: Partial<CreateUserDto>): void {
    if (actor.role === Role.SUPER_ADMIN) return;

    if (actor.role === Role.ADMIN) {
      if (dto.role === Role.SUPER_ADMIN) {
        throw new ForbiddenException('Cannot assign SUPER_ADMIN role');
      }
      if (dto.regionId && dto.regionId !== actor.regionId) {
        throw new ForbiddenException('Cannot assign user outside your region');
      }
      return;
    }

    if (actor.role === Role.MANAGER) {
      if (dto.role && dto.role !== Role.USER) {
        throw new ForbiddenException('MANAGER can only assign USER role');
      }
      if (dto.centerId && dto.centerId !== actor.centerId) {
        throw new ForbiddenException('Cannot assign user outside your center');
      }
      return;
    }

    throw new ForbiddenException('Insufficient permissions');
  }

  async create(createUserDto: CreateUserDto, actor?: ActiveUser): Promise<Users> {
    // Public signup defaults to USER and must not grant elevated roles
    const safeRole = actor ? createUserDto.role ?? Role.USER : Role.USER;
    if (actor) {
      this.assertCanAssignTarget(actor, { ...createUserDto, role: safeRole });
    } else if (createUserDto.role && createUserDto.role !== Role.USER) {
      throw new ForbiddenException('Public signup cannot assign elevated roles');
    }

    const {
      email,
      contact,
      nationalId,
      password,
      regionId,
      districtId,
      centerId,
      isActive,
      ...rest
    } = createUserDto;

    if (!contact || !nationalId) {
      throw new BadRequestException('Contact and nationalId are required');
    }
    const [emailExisted, contactExisted, nationalIdExisted] = await Promise.all([
      this.prisma.users.findFirst({ where: { email } }),
      contact ? this.prisma.users.findFirst({ where: { contact } }) : Promise.resolve(null),
      nationalId ? this.prisma.users.findFirst({ where: { nationalId } }) : Promise.resolve(null),
    ]);

    if (emailExisted) {
      throw new ConflictException(`User with email "${email}" already exists`);
    }
    if (contactExisted) {
      throw new ConflictException(`User with contact "${contact}" already exists`);
    }
    if (nationalIdExisted) {
      throw new ConflictException(`User with nationalId "${nationalId}" already exists`);
    }
    

    const hashedPassword = await this.passwordService.hashPassword(password);

    const resolvedCenterId =
      actor?.role === Role.MANAGER ? (actor.centerId ?? undefined) : centerId;
    const resolvedRegionId =
      actor?.role === Role.ADMIN ? (actor.regionId ?? regionId) : regionId;

    const data: Prisma.UsersUncheckedCreateInput = {
      ...rest,
      email,
      contact,
      nationalId,
      password: hashedPassword,
      role: safeRole,
      isActive: actor ? (isActive ?? true) : false,
      regionId: resolvedRegionId,
      districtId,
      centerId: resolvedCenterId,
    };

    try {
      return await this.prisma.users.create({ data });
    } catch (error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError) {
        if (error.code === 'P2002') {
          throw new ConflictException('User with unique field already exists');
        }
        if (error.code === 'P2003') {
          throw new BadRequestException('Invalid reference ID');
        }
      }
      throw new InternalServerErrorException('Problem creating user');
    }
  }

  async findAll(actor: ActiveUser): Promise<Users[]> {
    return this.prisma.users.findMany({
      where: this.buildScopeWhere(actor),
      orderBy: { createdAt: 'desc' },
    });
  }

  async findOne(id: string, actor: ActiveUser): Promise<Users> {
    const scopeWhere = this.buildScopeWhere(actor);
    const user = await this.prisma.users.findFirst({
      where: {
        AND: [{ id }, scopeWhere],
      },
    });

    if (!user) {
      const exists = await this.prisma.users.findUnique({ where: { id }, select: { id: true } });
      if (!exists) {
        throw new NotFoundException(`User not found with ID "${id}"`);
      }
      throw new ForbiddenException('You do not have access to this user');
    }

    return user;
  }

  async update(id: string, updateUserDto: UpdateUserDto, actor: ActiveUser): Promise<Users> {
    await this.findOne(id, actor);

    if (actor.role !== Role.SUPER_ADMIN && updateUserDto.role) {
      this.assertCanAssignTarget(actor, updateUserDto);
    }

    const {
      password,
      role,
      regionId,
      districtId,
      centerId,
      ...rest
    } = updateUserDto;

    const dataToUpdate: Prisma.UsersUncheckedUpdateInput = {
      ...rest,
    };

    if (password) {
      dataToUpdate.password = await this.passwordService.hashPassword(password);
    }

    // Only privileged actors can change role or scope assignments
    if (actor.role !== Role.USER) {
      if (role !== undefined) {
        dataToUpdate.role = role;
      }
      if (regionId !== undefined) {
        dataToUpdate.regionId =
          actor.role === Role.ADMIN ? (actor.regionId ?? regionId) : regionId;
      }
      if (districtId !== undefined) {
        dataToUpdate.districtId = districtId;
      }
      if (centerId !== undefined) {
        dataToUpdate.centerId =
          actor.role === Role.MANAGER ? (actor.centerId ?? centerId) : centerId;
      }
    }

    try {
      return await this.prisma.users.update({
        where: { id },
        data: dataToUpdate,
      });
    } catch (error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError) {
        if (error.code === 'P2002') {
          const target = Array.isArray(error.meta?.target)
            ? error.meta.target.join(', ')
            : 'unique field';
          throw new ConflictException(`User with that ${target} already exists`);
        }
        if (error.code === 'P2003') {
          throw new BadRequestException('Invalid reference ID');
        }
        if (error.code === 'P2025') {
          throw new NotFoundException(`User not found with ID "${id}"`);
        }
      }

      throw new InternalServerErrorException(`User with ID "${id}" not updated`);
    }
  }

  async remove(id: string, actor: ActiveUser): Promise<Users> {
    await this.findOne(id, actor);

    if (actor.role === Role.USER) {
      throw new ForbiddenException('Users cannot delete accounts');
    }

    try {
      return await this.prisma.users.delete({
        where: { id },
      });
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2025'
      ) {
        throw new NotFoundException(`User not found with ID "${id}"`);
      }
      throw new InternalServerErrorException('User cannot be deleted');
    }
  }
}