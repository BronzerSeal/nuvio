import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateBoarDto } from './dto/create-board.dto.js';

@Injectable()
export class BoardService {
  constructor(private readonly prisma: PrismaService) {}

  createBoard = async (dto: CreateBoarDto) => {
    return this.prisma.board.create({
      data: dto,
    });
  };
}
