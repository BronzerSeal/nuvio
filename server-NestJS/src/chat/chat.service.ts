import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { CursorAndLimitDto } from './dto/cursorAndLimit.dto.js';
import { ChatGateway } from './chat.gateway.js';

@Injectable()
export class ChatService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly chatGateway: ChatGateway,
  ) {}

  getChatMembers = async (companyId: string, dto: CursorAndLimitDto) => {
    const { limit, cursorId } = dto;

    const take = Number(limit);

    const memberships = await this.prisma.companyMember.findMany({
      where: {
        companyId,
      },
      select: {
        id: true,
        user: {
          select: {
            id: true,
            name: true,
            email: true,
            image: true,
            bio: true,
          },
        },
      },
      take: take + 1,

      cursor: cursorId ? { id: cursorId } : undefined,
      skip: cursorId ? 1 : undefined,

      orderBy: {
        id: 'desc',
      },
    });

    const hasNextPage = memberships.length > take;

    const data = hasNextPage ? memberships.slice(0, -1) : memberships;

    const lastItem = data[data.length - 1];

    return {
      data,
      nextCursor: lastItem ? lastItem.id : null,
      hasNextPage,
    };
  };

  getChatMessages = async (
    userId: string,
    companyId: string,
    conversationId: string,
    { limit, cursorId }: CursorAndLimitDto,
  ) => {
    const conversation = await this.requireConversationAccess({
      userId,
      companyId,
      conversationId,
      limit,
      cursorId,
    });

    const take = Number(limit);
    const messages = await this.prisma.chatMessage.findMany({
      where: {
        conversationId: conversation.id,
      },
      orderBy: { createdAt: 'desc' },
      take: take + 1,
      ...(cursorId ? { cursor: { id: cursorId }, skip: 1 } : {}),
    });

    const hasNextPage = messages.length > take;
    const data = hasNextPage ? messages.slice(0, -1) : messages;
    const lastItem = data[data.length - 1];

    return {
      data,
      nextCursor: lastItem ? lastItem.id : null,
      hasNextPage,
    };
  };

  getConversation = async (
    userId: string,
    companyId: string,
    targetUserId: string,
  ) => {
    const recipient = await this.prisma.companyMember.findUnique({
      where: {
        userId_companyId: {
          userId: targetUserId,
          companyId,
        },
      },
      select: { userId: true },
    });

    if (!recipient) {
      throw new NotFoundException({
        message: 'Conversation participant not found',
      });
    }

    const [user1Id, user2Id] = [userId, targetUserId].sort();
    const chat = await this.prisma.chat.upsert({
      where: { companyId },
      update: {},
      create: { companyId },
      select: { id: true },
    });

    const conversation = await this.prisma.chatConversation.upsert({
      where: {
        chatId_user1Id_user2Id: {
          chatId: chat.id,
          user1Id,
          user2Id,
        },
      },
      update: {},
      create: {
        chatId: chat.id,
        user1Id,
        user2Id,
      },
      select: { id: true },
    });

    return { conversationId: conversation.id };
  };

  sendChatMessage = async (
    userId: string,
    companyId: string,
    conversationId: string,
    message: string,
  ) => {
    const conversation = await this.requireConversationAccess({
      userId,
      companyId,
      conversationId,
      limit: 1,
    });

    const newMessage = await this.prisma.chatMessage.create({
      data: {
        conversationId: conversation.id,
        senderId: userId,
        message,
      },
    });

    this.chatGateway.emitConversationUpdated(conversationId);
    console.log(
      'emitted conversation-updated for conversationId:',
      conversationId,
    );

    return newMessage;
  };

  async requireConversationAccess({
    userId,
    companyId,
    conversationId,
  }: {
    userId: string;
    companyId: string;
    conversationId: string;
    limit: number;
    cursorId?: string;
  }) {
    const conversation = await this.prisma.chatConversation.findFirst({
      where: {
        id: conversationId,
        chat: { companyId },
        OR: [{ user1Id: userId }, { user2Id: userId }],
      },
      select: { id: true },
    });

    if (!conversation) {
      throw new NotFoundException('Conversation not found');
    }

    return conversation;
  }
}
