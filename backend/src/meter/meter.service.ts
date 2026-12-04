import {
  ConflictException,
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { CreateMeterDto } from './dto/create-meter.dto.js';
import { UpdateMeterDto } from './dto/update-meter.dto.js';
import { PrismaService } from '../database/database.service.js';
import { Meter } from '../../generated/prisma/index.js';

@Injectable()
export class MeterService {
  constructor(private readonly prisma: PrismaService) {}

  async create(createMeterDto: CreateMeterDto): Promise<Meter> {
    const { name } = createMeterDto;
    const nameExist = await this.prisma.meter.findUnique({
      where: { name },
    });
    if (!nameExist) throw new ConflictException(`Meter name already exist`);
    const meter = await this.prisma.meter.create({
      data: createMeterDto,
    });
    if (!meter)
      throw new InternalServerErrorException(`Meter name creation fail`);
    return meter;
  }

  async findAll(): Promise<Meter[]> {
    const findAll = await this.prisma.meter.findMany();
    if (!findAll) throw new NotFoundException(`No meter record`);
    return findAll;
  }

  async findOne(id: string): Promise<Meter> {
    const findMeter = await this.prisma.meter.findUnique({
      where: { id },
    });
    if (!findMeter)
      throw new NotFoundException(`Meter with id: ${id} not found `);
    return findMeter;
  }

  async update(id: string, updateMeterDto: UpdateMeterDto): Promise<Meter> {
    const findMeter = await this.prisma.meter.findUnique({
      where: { id },
    });
    if (!findMeter)
      throw new NotFoundException(`Meter with id: ${id} not found `);
    const updateMeter = await this.prisma.meter.update({
      where:{id},
      data: updateMeterDto
    });
    if(!updateMeter) throw new InternalServerErrorException(`Error Occurred meter not updated with id:${id}`)
    return updateMeter;
  }

  async remove(id: string): Promise<string> {
    const findMeter = await this.prisma.meter.findFirst({
      where: { id },
    });
    if (!findMeter)
      throw new NotFoundException(`Meter with id: ${id} not found `);

    return ` Meter deleted Successfully`;
  }
}
