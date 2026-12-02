import {
    BadRequestException,
  ConflictException,
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { CreateCenterDto } from './dto/create-center.dto.js';
import { UpdateCenterDto } from './dto/update-center.dto.js';
import { PrismaService } from '../database/database.service.js';
import { Center, Prisma } from '../../generated/prisma/index.js';
import { find } from 'rxjs';
import { CreateManyCentersDto } from './dto/create-many-dto.js';

@Injectable()
export class CenterService {
  constructor(private readonly prisma: PrismaService) {}

  async create(createCenterDto: CreateCenterDto): Promise<Center> {
    const { name, districtId } = createCenterDto;
    const findDistrict = await this.prisma.district.findFirst({
      where: { id:districtId },
    });
    if (!findDistrict) throw new NotFoundException(`District cannot be found with id: ${districtId}`);
    const findExited = await this.prisma.center.findFirst({
      where: { name },
    });
    if (findExited) throw new ConflictException(`Center name already Existed`);
    const newCenter = await this.prisma.center.create({
      data: createCenterDto,
    });
    if (!newCenter)
      throw new InternalServerErrorException(
        `Error Occurred center ot created`,
      );

    return newCenter;
  }

  async createMany(
    createManyCentersDto: CreateManyCentersDto): Promise<{ createdCount: number; skippedExisting: string[] }> {
    const uniqueMap = new Map<
      string,
      { name: string; districtId: string; address: string; gps: string }
    >();

    for (const center of createManyCentersDto.centers) {
      const trimmedName = center.name.trim();
      const key = trimmedName.toLowerCase();
      if (!uniqueMap.has(key)) {
        uniqueMap.set(key, {
          name: trimmedName,
          districtId: center.districtId.trim(),
          address: center.address.trim(),
          gps: center.gps.trim(),
        });
      }
    }

    const uniqueCenters = [...uniqueMap.values()];
    const districtIds = [...new Set(uniqueCenters.map((c) => c.districtId))];

    const existingDistricts = await this.prisma.district.findMany({
      where: { id: { in: districtIds } },
      select: { id: true },
    });

    const validDistrictIds = new Set(existingDistricts.map((d) => d.id));
    const missingDistrictIds = districtIds.filter(
      (id) => !validDistrictIds.has(id),
    );

    if (missingDistrictIds.length > 0) {
      throw new BadRequestException(
        `Invalid districtId(s): ${missingDistrictIds.join(', ')}`,
      );
    }

    const existingCenters = await this.prisma.center.findMany({
      where: {
        name: {
          in: uniqueCenters.map((c) => c.name),
          mode: 'insensitive',
        },
      },
      select: { name: true },
    });

    const existingLowerNames = new Set(
      existingCenters.map((c) => c.name.trim().toLowerCase()),
    );
    const skippedExisting = existingCenters.map((c) => c.name);
    const centersToCreate = uniqueCenters.filter(
      (c) => !existingLowerNames.has(c.name.toLowerCase()),
    );

    try {
      const created =
        centersToCreate.length > 0
          ? await this.prisma.center.createMany({
            data: centersToCreate,
            skipDuplicates: true,
          })
          : { count: 0 };

      return {
        createdCount: created.count,
        skippedExisting,
      };
    } catch (error) {
      //this.logger.error('Bulk center creation failed', error);
      throw new InternalServerErrorException('Bulk center creation failed');
    }
  }

  async findAll(): Promise<Center[]> {
    const allCenters = await this.prisma.center.findMany();
    if (!allCenters) throw new NotFoundException(`No center Records`);
    return allCenters;
  }

  async findOne(id: string): Promise<Center> {
    if (!id) throw new NotFoundException(`Center Id not Provided`);
    const findCenter = await this.prisma.center.findUnique({
      where: { id },
    });
    if (!findCenter) throw new NotFoundException(`Center Not found with ${id}`);
    return findCenter;
  }

  async update(id: string, updateCenterDto: UpdateCenterDto): Promise<Center> {
    if (!id) throw new NotFoundException(`Center Id not Provided`);
    const findCenter = await this.prisma.center.findUnique({
      where: { id },
    });
    if (!findCenter) throw new NotFoundException(`Center Not found with ${id}`);
    const newCenter = await this.prisma.center.update({
      where: { id },
      data: updateCenterDto,
    });
    if (!newCenter)
      throw new InternalServerErrorException(
        `Error Occurred Center not created`,
      );
    return newCenter;
  }

  async removeAll(): Promise<{ message: string, deletedCount: number }> {
    try {
      const deleted = await this.prisma.center.deleteMany();
      if (deleted.count === 0) throw new NotFoundException(`No data available to be deleted`)
      if (!deleted) throw new InternalServerErrorException(`All Centers not deleted`)
      return {
        deletedCount: deleted.count,
        message: 'All Centers deleted successfully',
      };
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2003'
      ) {
        throw new ConflictException(
          'Cannot delete all Centers because related records still reference them',
        );
      }

      throw error;
    }
  }

  async remove(id: string): Promise<string> {
    if (!id) throw new NotFoundException(`Center Id not Provided`);
    const findCenter = await this.prisma.center.findUnique({
      where: { id },
    });
    if (!findCenter) throw new NotFoundException(`Center Not found with ${id}`);
    const deleted = await this.prisma.center.delete({
      where:{id}
    });
    if(!deleted) throw new InternalServerErrorException(`Error Occurred Center not deleted`)
    return `Center Deleted successfully`
  }
}
