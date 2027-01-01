import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { GetUserCompaniesDto } from './dto/getUserCompanies.dto.js';
import { SearchUsersDto } from './dto/searchUsers.dto.js';
import { UpdateUserDto } from './dto/updateUser.dto.js';

@Injectable()
export class UserService {
  constructor(private readonly prisma: PrismaService) {}

  userCompanies = async (userId: string, { limit }: GetUserCompaniesDto) => {
    const LIMIT = Math.min(Number(limit) || 5, 50);

    return this.prisma.company.findMany({
      where: {
        members: {
          some: {
            userId,
          },
        },
      },
      take: LIMIT,
      orderBy: {
        createdAt: 'desc',
      },
    });
  };

  searchUsers = async (
    userId: string,
    { companyId, userNameOrEmail }: SearchUsersDto,
  ) => {
    return this.prisma.user.findMany({
      where: {
        AND: [
          {
            OR: [
              {
                name: {
                  contains: userNameOrEmail,
                  mode: 'insensitive',
                },
              },
              {
                email: {
                  contains: userNameOrEmail,
                  mode: 'insensitive',
                },
              },
            ],
          },
          {
            id: {
              not: userId,
            },
          },
        ],
      },
      select: {
        id: true,
        name: true,
        email: true,
        image: true,
        memberships: {
          where: {
            companyId,
          },
          select: {
            companyId: true,
          },
        },
      },
    });
  };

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

  updateMe = async (userId: string, userData: UpdateUserDto) => {
    const user = await this.prisma.user.update({
      where: {
        id: userId,
      },
      data: {
        name: userData.name,
        email: userData.email,
        bio: userData.bio,
        ...(userData.urls !== undefined && {
          urls: {
            deleteMany: {},
            create: userData.urls.map((url) => ({
              value: url.value,
            })),
          },
        }),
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
