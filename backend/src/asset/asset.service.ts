import { ConflictException, Injectable, InternalServerErrorException, NotFoundException } from '@nestjs/common';
import { CreateAssetDto } from './dto/create-asset.dto.js';
import { UpdateAssetDto } from './dto/update-asset.dto.js';
import { PrismaService } from '../database/database.service.js';
import { Asset, Prisma } from '../../generated/prisma/index.js';

@Injectable()
export class AssetService {
  constructor(private readonly prisma:PrismaService){}

  async create(createAssetDto: CreateAssetDto): Promise<Asset> {
    const { name, type } = createAssetDto
   const findExistingAsset = await this.prisma.asset.findUnique({
    where:{
      name_type: { name, type }
    }
  })
    if (findExistingAsset) throw new ConflictException(`Asset with name "${name}" and type "${type}" already exists`)

    try {
      const newAsset = await this.prisma.asset.create({
        data: createAssetDto,
      });
      return newAsset;
    } catch (error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2002') {
        throw new ConflictException(`Asset with name "${name}" and type "${type}" already exists`);
      }
      throw new InternalServerErrorException('Failed to create Asset');
    }
  }

  async findAll(): Promise<Asset[]> {
    return this.prisma.asset.findMany({
      orderBy: { createdAt: 'desc' },
    });
  }

  async findOne(id: string): Promise<Asset> {
    const asset = await this.prisma.asset.findUnique({
      where: { id },
    });

    if (!asset) {
      throw new NotFoundException(`Asset with ID "${id}" not found`);
    }

    return asset;
  }

  async update(id: string, updateAssetDto: UpdateAssetDto): Promise<Asset> {
    await this.findOne(id); // Ensures asset exists (throws 404 if not)

    try {
      return await this.prisma.asset.update({
        where: { id },
        data: updateAssetDto,
      });
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2002'
      ) {
        throw new ConflictException(
          'An Asset with this name and type combination already exists',
        );
      }
      throw new InternalServerErrorException(`Failed to update Asset "${id}"`);
    }
  }

  async remove(id: string): Promise<Asset> {
    await this.findOne(id); // Ensures asset exists (throws 404 if not)

    try {
      return await this.prisma.asset.delete({
        where: { id },
      });
    } catch(error) {
       if ( error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2025'  ) {
         throw new NotFoundException(`Asset not found with ID "${id}"`);
       }
      throw new InternalServerErrorException(`Failed to delete Asset "${id}"`);
      }

    }

}