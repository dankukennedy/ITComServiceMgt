import { ConflictException, Injectable, InternalServerErrorException, NotFoundException } from '@nestjs/common';
import { CreateRegionDto } from './dto/create-region.dto.js';
import { UpdateRegionDto } from './dto/update-region.dto.js';
import { PrismaService } from '../database/database.service.js';
import { Prisma, Region } from '../../generated/prisma/index.js';
import { CreateManyRegionsDto } from './dto/create-many-region.dto.js';
import { UpdateManyRegionsDto } from './dto/update-many-regions.dto.js';
import { PrismaClientExtends } from '@prisma/client/extension';

@Injectable()
export class RegionService {
  constructor (private readonly prisma: PrismaService) { }

  async create(createRegionDto: CreateRegionDto): Promise<Region> {
    const { name } = createRegionDto
    const existedRegionName = await this.prisma.region.findFirst({
      where: { name }
    })

    if (existedRegionName) throw new ConflictException(`region with ${name} existed already`)
    try {
      return this.prisma.region.create({
        data: createRegionDto
      });
    } catch (error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2002') {
        throw new ConflictException(`Region with name "${name}" already exists`,);
      }
      throw new InternalServerErrorException(`Error Occurred Region not created`)

    }

  }

  async createMany(createManyRegionsDto: CreateManyRegionsDto): Promise<{ createdCount: number; skippedExisting: string[] }> {
    const uniqueRegions = [
      ...new Map(
        createManyRegionsDto.regions.map((region) => [region.name, region]),
      ).values(),
    ];

    const existingRegions = await this.prisma.region.findMany({
      where: { name: { in: uniqueRegions.map((r) => r.name) } },
      select: { name: true },
    });

    const existingNames = new Set(existingRegions.map((r) => r.name));
    const regionsToCreate = uniqueRegions.filter(
      (r) => !existingNames.has(r.name),
    );

    const created =
      regionsToCreate.length > 0
        ? await this.prisma.region.createMany({
          data: regionsToCreate,
          skipDuplicates: true,
        })
        : { count: 0 };
    if (!created) throw new InternalServerErrorException(`Error Occurred Bulk Region Not created`)

    return {
      createdCount: created.count,
      skippedExisting: [...existingNames],
    };
  }


  async findAll(): Promise<Region[]> {
    const allRegions = await this.prisma.region.findMany({
      select: {
        id: true,
        name: true,
        createdAt: true,
        updatedAt: true,
        districts: {
          select: {
            id: true,
            name: true,
          },
        },
      },
    })
    if (!allRegions) throw new NotFoundException(`No Regions entered`)
    return allRegions;
  }

  async findOne(id: string): Promise<Region> {
    if (!id) throw new NotFoundException(`region with ${id} not found`)
    const region = await this.prisma.region.findUnique({
      where: { id }, select: {
        id: true,
        name: true,
        createdAt: true,
        updatedAt: true,
        districts: {
          select: {
            id: true,
            name: true,
          },
        },
      }
    });
    if (!region) throw new NotFoundException(`region with ${id} not found`)
    return region;
  }

  async update(id: string, updateRegionDto: UpdateRegionDto): Promise<Region> {
   await this.findOne(id)
    const existingRegion = await this.prisma.region.findUnique({
      where: { id },
    });
    if (!existingRegion) throw new NotFoundException(`region with ${id} not found`)
    const updatedRegion = this.prisma.region.update({
      where: { id },
      data: updateRegionDto
    });
    if (!updatedRegion) throw new InternalServerErrorException(`Region update not successful`)
    return updatedRegion
  }

  async updateMany(updateManyRegionsDto: UpdateManyRegionsDto): Promise<{ regions: Region[], updatedCount: number }> {
    const { regions } = updateManyRegionsDto;

    // Deduplicate payload by ID (last entry wins if duplicate IDs are sent)
    const itemsById = new Map(regions.map((item) => [item.id, item]));
    const uniqueItems = [...itemsById.values()];
    const ids = uniqueItems.map((item) => item.id);

    // Verify all target IDs exist before running the transaction
    const existingRegions = await this.prisma.region.findMany({
      where: { id: { in: ids } },
      select: { id: true },
    });

    const existingIds = new Set(existingRegions.map((r) => r.id));
    const missingIds = ids.filter((id) => !existingIds.has(id));

    if (missingIds.length > 0) {
      throw new NotFoundException(
        `Region(s) not found with ID(s): ${missingIds.join(', ')}`,
      );
    }

    const updated = await this.prisma.$transaction(
      uniqueItems.map(({ id, ...data }) =>
        this.prisma.region.update({
          where: { id },
          data,
        }),
      ),
    );
    if (!updated) throw new InternalServerErrorException(`Regions not updated`)
    return {
      updatedCount: updated.length,
      regions: updated,
    };
  }

  async remove(id: string): Promise<Region> {
    await this.findOne(id)
    const existingRegion = await this.prisma.region.findUnique({
      where: { id },
    });
    if (!existingRegion) throw new NotFoundException(`region with ${id} not found`);
    const deleted = this.prisma.region.delete({
      where: { id }
    });
    if (!deleted) throw new NotFoundException(`No data available to be deleted`)
    return existingRegion;
  }

  async removeAll(): Promise<{ deletedCount: number; message: string }> {
    try {
      const deleted = await this.prisma.region.deleteMany();
      if (deleted.count === 0) throw new NotFoundException(`No data available to be deleted`)
      if (!deleted) throw new InternalServerErrorException(`All Regions not deleted`)
      return {
        deletedCount: deleted.count,
        message: 'All regions deleted successfully',
      };
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2003'
      ) {
        throw new ConflictException(
          'Cannot delete all regions because related records still reference them',
        );
      }

      throw error;
    }
  }

}
