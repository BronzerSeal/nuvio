import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  UseGuards,
} from '@nestjs/common';
import { BoardService } from './board.service.js';
import { Session, type UserSession } from '@thallesp/nestjs-better-auth';
import { CreateBoarDto } from './dto/create-board.dto.js';
import { CompanyRoles } from '../decorators/company-roles.decorator.js';
import { CompanyRole } from '../guards/companyRole.guard.js';

@Controller('board')
export class BoardController {
  constructor(private readonly boardService: BoardService) {}

  @Post('/new-board')
  createBoard(
    @Session() session: UserSession,
    @Body() dto: CreateBoarDto,
  ) {
    return this.boardService.createBoard(session.user.id, dto);
  }

  @Get('/company/:companyId')
  @UseGuards(CompanyRole)
  @CompanyRoles('owner', 'admin', 'member')
  getCompanyBoards(@Param('companyId') companyId: string) {
    return this.boardService.getAllBoards(companyId);
  }

  @Get('/:companyId/boards/:boardId')
  getCompanyBoard(
    @Session() session: UserSession,
    @Param('companyId') companyId: string,
    @Param('boardId') boardId: string,
  ) {
    return this.boardService.getBoard(session.user.id, companyId, boardId);
  }

  @Delete('/:boardId')
  deleteCompanyBoard(
    @Session() session: UserSession,
    @Param('boardId') boardId: string,
  ) {
    return this.boardService.deleteBoard(session.user.id, boardId);
  }

  @Get('/:boardId/tasks')
  getBoardTasks(
    @Session() session: UserSession,
    @Param('boardId') boardId: string,
  ) {
    return this.boardService.boardTasks(session.user.id, boardId);
  }
}
