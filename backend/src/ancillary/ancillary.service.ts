import { ConflictException, Injectable, InternalServerErrorException, NotFoundException } from '@nestjs/common';
import { CreateAncillaryDto } from './dto/create-ancillary.dto.js';
import { UpdateAncillaryDto } from './dto/update-ancillary.dto.js';
import { PrismaService } from '../database/database.service.js';
import { Ancillary, Prisma} from '../../generated/prisma/index.js';

@Injectable()
export class AncillaryService {

  constructor (private readonly prisma:PrismaService){}

  async create(createAncillaryDto: CreateAncillaryDto): Promise<Ancillary> {
    const { name } = createAncillaryDto
    const existedAncillary = await this.prisma.ancillary.findUnique({
      where:{ name}
    })
    if(existedAncillary) throw new  ConflictException(`Ancillary with name: ${name} existed`)
    try {
      return await this.prisma.ancillary.create({
        data: createAncillaryDto
      })
    } catch (error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2002') {
        throw new ConflictException(`Ancillary with name "${name}" already exists`,);
      }
      throw new InternalServerErrorException(`Error Occurred Ancillary not created`)
    }
  }


  async findAll(): Promise<Ancillary[]> {
    return await this.prisma.ancillary.findMany({
      orderBy: { createdAt: 'desc' }
    })
  }

  async findOne(id: string): Promise<Ancillary> {
     const findAncillary = await this.prisma.ancillary.findUnique({
      where:{id}
     })
    if (!findAncillary) throw new NotFoundException(`Ancillary not found with id: ${id}`)
    return findAncillary
  }

  async update(id: string, updateAncillaryDto: UpdateAncillaryDto): Promise<Ancillary> {
    await this.findOne(id)
    try {
      return await this.prisma.ancillary.update({
        where:{id},
        data: updateAncillaryDto
      })
    } catch (error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError) {
        if (error.code === 'P2002') {
          throw new ConflictException(`Ancillary with name "${updateAncillaryDto.name}" already exists`,
          );
        }
        if (error.code === 'P2025') {
          throw new NotFoundException(`Ancillary with ID "${id}" not found`);
        }
      }
      throw new InternalServerErrorException(`Failed to update Ancillary "${id}"`);

    }
  }

  async remove(id: string): Promise<Ancillary> {
    await this.findOne(id)
    try {
      return await this.prisma.ancillary.delete({
        where:{id}
      })
    } catch (error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError) {
        if (error.code === 'P2025') {
          throw new NotFoundException(`Ancillary with ID "${id}" not found`);
        }
      }
      throw new InternalServerErrorException(`Failed to delete Ancillary "${id}"`);
    }
  }

}
