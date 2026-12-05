import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateNoteDto } from './dto/create-note.dto.js';

@Injectable()
export class NotesService {
  constructor(private readonly prisma: PrismaService) {}

  findAll() {
    return this.prisma.note.findMany({ orderBy: { createdAt: 'desc' } });
  }

  async findOne(id: string) {
    const note = await this.prisma.note.findUnique({ where: { id } });
    if (!note) {
      throw new NotFoundException(`Catatan ${id} tidak ditemukan`);
    }
    return note;
  }

  create(dto: CreateNoteDto) {
    return this.prisma.note.create({ data: dto });
  }
}