import { Injectable } from '@nestjs/common';
import { CreateParticipantDto } from './dto/create-participant.dto.js';
import { UpdateParticipantDto } from './dto/update-participant.dto.js';
import { PrismaService } from '../database/database.service.js';

@Injectable()
export class ParticipantService {
  constructor (private readonly prisma: PrismaService) { }

  async create(createParticipantDto: CreateParticipantDto) {
    return 'This action adds a new participant';
  }

  async findAll() {
    return `This action returns all participant`;
  }

  async findOne(id: string) {
    return `This action returns a #${id} participant`;
  }

  async update(id: string, updateParticipantDto: UpdateParticipantDto) {
    return `This action updates a #${id} participant`;
  }

  async remove(id: string) {
    return `This action removes a #${id} participant`;
  }
}
