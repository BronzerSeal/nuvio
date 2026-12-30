import {
  Body,
  Controller,
  Get,
  Param,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import { ChatService } from './chat.service.js';
import { CompanyRole } from '../guards/companyRole.guard.js';
import { CompanyRoles } from '../decorators/company-roles.decorator.js';
import { CursorAndLimitDto } from './dto/cursorAndLimit.dto.js';
import { Session, type UserSession } from '@thallesp/nestjs-better-auth';
import { SendChatMsgDto } from './dto/sendChatMsg.dto.js';

@Controller('chat')
export class ChatController {
  constructor(private readonly chatService: ChatService) {}

  @Get('/:companyId')
  @UseGuards(CompanyRole)
  @CompanyRoles('owner', 'admin', 'member')
  getCompanyChat(
    @Param('companyId') companyId: string,
    @Query() query: CursorAndLimitDto,
  ) {
    return this.chatService.getChatMembers(companyId, query);
  }

  @Get('/:companyId/conversation/:userId')
  @UseGuards(CompanyRole)
  @CompanyRoles('owner', 'admin', 'member')
  getChatConversation(
    @Session() session: UserSession,
    @Param('companyId') companyId: string,
    @Param('userId') userId: string,
    @Query() query: CursorAndLimitDto,
  ) {
    return this.chatService.getChatMessages(
      session.user.id,
      companyId,
      userId,
      query,
    );
  }

  @Get('/:companyId/:conversationId')
  @UseGuards(CompanyRole)
  @CompanyRoles('owner', 'admin', 'member')
  getConversation(
    @Session() session: UserSession,
    @Param('companyId') companyId: string,
    @Param('conversationId') conversationId: string,
  ) {
    return this.chatService.getConversation(
      session.user.id,
      companyId,
      conversationId,
    );
  }

  @Post('/:companyId/:conversationId')
  @UseGuards(CompanyRole)
  @CompanyRoles('owner', 'admin', 'member')
  sendChatMessage(
    @Session() session: UserSession,
    @Param('companyId') companyId: string,
    @Param('conversationId') conversationId: string,
    @Body() dto: SendChatMsgDto,
  ) {
    return this.chatService.sendChatMessage(
      session.user.id,
      companyId,
      conversationId,
      dto.message,
    );
  }
}
