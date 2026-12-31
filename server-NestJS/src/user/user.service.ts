import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class UserService {
  constructor(private readonly prisma: PrismaService) {}

  getMe = async (userId: string) => {
    const user = await this.prisma.user.findUnique({
      where: {
        id: userId,
      },
      include: {
        urls: true,
      },
    });

    if (!user) {
      throw new NotFoundException('User not found');
    }

    return user;
  };
}
