import { Body, Controller, Post, UseGuards } from '@nestjs/common';
import { BoardService } from './board.service.js';
import { AuthGuard } from '@thallesp/nestjs-better-auth';
import { CreateBoarDto } from './dto/create-board.dto.js';
import { CompanyRoles } from '../decorators/company-roles.decorator.js';

@Controller('board')
export class BoardController {
  constructor(private readonly boardService: BoardService) {}

  @UseGuards(AuthGuard)
  @CompanyRoles('owner', 'admin', 'member')
  @Post('/new-board')
  createBoard(@Body() dto: CreateBoarDto) {
    this.boardService.createBoard(dto);
  }
}
