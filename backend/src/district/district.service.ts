import { BadRequestException, ConflictException, Injectable, InternalServerErrorException, NotFoundException } from '@nestjs/common';
import { CreateDistrictDto } from './dto/create-district.dto.js';
import { UpdateDistrictDto } from './dto/update-district.dto.js';
import { PrismaService } from '../database/database.service.js';
import { District, Prisma } from '../../generated/prisma/index.js';
import { CreateManyDistrictsDto } from './dto/create-many-district.dto.js';

@Injectable()
export class DistrictService {
  constructor (private readonly prisma: PrismaService) { }

  async create(createDistrictDto: CreateDistrictDto): Promise<District> {
    const { name } = createDistrictDto
    const districtExisted = await this.prisma.district.findFirst({
      where: { name }
    })
    if (districtExisted) throw new ConflictException(`District  ${name} existed already`);
    const newDistrict = await this.prisma.district.create({
      data: createDistrictDto
    })
    if (!newDistrict) throw new InternalServerErrorException(`fail to save Data in DB`)
    return newDistrict;
  }


  async createMany( createManyDistrictsDto: CreateManyDistrictsDto,
  ): Promise<{ createdCount: number; skippedExisting: string[] }> {
    const uniqueDistricts = [
      ...new Map(
        createManyDistrictsDto.districts.map((district) => [district.name.trim(), {
          ...district,
          name: district.name.trim(),
        }]),
      ).values(),
    ];

    const regionIds = [...new Set(uniqueDistricts.map((d) => d.regionId))];
    const existingRegions = await this.prisma.region.findMany({
      where: { id: { in: regionIds } },
      select: { id: true },
    });
    const validRegionIds = new Set(existingRegions.map((r) => r.id));
    const missingRegionIds = regionIds.filter((id) => !validRegionIds.has(id));

    if (missingRegionIds.length > 0) {
      throw new BadRequestException(
        `Invalid regionId(s): ${missingRegionIds.join(', ')}`,
      );
    }

    const existingDistricts = await this.prisma.district.findMany({
      where: { name: { in: uniqueDistricts.map((d) => d.name) } },
      select: { name: true },
    });

    const existingNames = new Set(existingDistricts.map((d) => d.name));
    const districtsToCreate = uniqueDistricts.filter(
      (d) => !existingNames.has(d.name),
    );

    try {
      const created =
        districtsToCreate.length > 0
          ? await this.prisma.district.createMany({
            data: districtsToCreate.map((d) => ({
              name: d.name,
              regionId: d.regionId,
            })),
            skipDuplicates: true,
          })
          : { count: 0 };

      return {
        createdCount: created.count,
        skippedExisting: [...existingNames],
      };
    } catch {
      throw new InternalServerErrorException('Bulk district creation failed');
    }
  }

  async findAll(): Promise<District[]> {
    const allDistrict = await this.prisma.district.findMany({
      include: {
        region: true,
      },
    })
    if (!allDistrict) throw new NotFoundException(`Districts data not found`)
    return allDistrict;
  }

  async findOne(id: string): Promise<District> {
    if (!id) throw new NotFoundException(`District not provided`)
    const findDistrict = await this.prisma.district.findFirst({
      where: { id }
    })
    if (!findDistrict) throw new NotFoundException(`District with Id :${id}  not found`)
    return findDistrict;
  }

  async update(id: string, updateDistrictDto: UpdateDistrictDto): Promise<District> {
    if (!id) throw new NotFoundException(`District not provided`)
    const findDistrict = await this.prisma.district.findUnique({
      where: { id },
    })
    if (!findDistrict) throw new NotFoundException(`District with id: ${id} cannot be found`)
    const updatedDistrict = await this.prisma.district.update({
     where:{id},
      data: updateDistrictDto
    })
    if (!updatedDistrict) throw new InternalServerErrorException(`District cannot be updated with ${id}`)
    return updatedDistrict;
  }


  async removeAll() {
    try {
      const deleted = await this.prisma.district.deleteMany();
      if (deleted.count === 0) throw new NotFoundException(`No data available to be deleted`)
      if(!deleted) throw new InternalServerErrorException(`Error Occurred Bulk Deletion failed`)
      return {
        deletedCount: deleted.count,
        message: 'All districts deleted successfully',
      };
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2003'
      ) {
        throw new ConflictException(
          'Cannot delete all districts because related records still reference them',
        );
      }

      throw error;
    }
  }

  async remove(id: string): Promise<string> {
    if (!id) throw new NotFoundException(`District with ${id} not provided`)
    const findDistrict = await this.prisma.district.findFirst({
      where: { id }
    })
      if (!findDistrict) throw new NotFoundException(`District with id :${id} not found`)
    const deleted = await this.prisma.district.delete({
      where: { id }
    })
    if(!deleted) throw new InternalServerErrorException(`District cannot be deleted`)
    return ` District deleted successfully`;
  }


}
