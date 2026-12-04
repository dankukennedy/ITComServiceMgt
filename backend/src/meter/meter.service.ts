import {
  ConflictException,
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { CreateMeterDto } from './dto/create-meter.dto.js';
import { UpdateMeterDto } from './dto/update-meter.dto.js';
import { PrismaService } from '../database/database.service.js';
import { Meter, Prisma } from '../../generated/prisma/index.js';

@Injectable()
export class MeterService {
  constructor(private readonly prisma: PrismaService) {}

  async create(createMeterDto: CreateMeterDto): Promise<Meter> {
    const { name } = createMeterDto;
    const nameExist = await this.prisma.meter.findUnique({
      where: { name },
    });
    if (!nameExist) throw new ConflictException(`Meter name already exist`);

    try {
      return await this.prisma.meter.create({
        data: createMeterDto
      });
    } catch (error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2002' ) {
        throw new ConflictException(`Meter with name "${name}" already exists`,        );
      }
      throw new InternalServerErrorException('Failed to create Meter');
    }

  }

  async findAll(): Promise<Meter[]> {
    return await this.prisma.meter.findMany({
      orderBy: { createdAt: 'desc' },
     });
  }

  async findOne(id: string): Promise<Meter> {
    await this.findOne(id)
    const findMeter = await this.prisma.meter.findUnique({
      where: { id },
    });
    if (!findMeter)
      throw new NotFoundException(`Meter with id: ${id} not found `);
    return findMeter;
  }

  async update(id: string, updateMeterDto: UpdateMeterDto): Promise<Meter> {
    await this.findOne(id); // Throws NotFoundException (404) if Meter does not exist

    try {
      return await this.prisma.meter.update({
        where: { id },
        data: updateMeterDto,
      });
    } catch (error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError) {
        if (error.code === 'P2002') {
          throw new ConflictException(`Meter with name "${updateMeterDto.name}" already exists`,
          );
        }
        if (error.code === 'P2025') {
          throw new NotFoundException(`Meter with ID "${id}" not found`);
        }
      }

      throw new InternalServerErrorException(`Failed to update Meter "${id}"`);
    }
  }

  async remove(id: string): Promise<Meter> {
    await this.findOne(id);
  try {
       return  await this.prisma.meter.delete({
      where: { id },
    });
  } catch (error) {
    throw new InternalServerErrorException(`Failed to delete Meter "${id}"`);

    }
  }


}
