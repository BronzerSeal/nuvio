import { Module } from '@nestjs/common';
import { AuthModule as BetterAuthModule } from '@thallesp/nestjs-better-auth';
import { PrismaService } from '../prisma/prisma.service.js';
import { createAuth } from './auth.js';

@Module({
  imports: [
    BetterAuthModule.forRootAsync({
      inject: [PrismaService],
      useFactory: (prisma: PrismaService) => ({
        auth: createAuth(prisma),
        isGlobal: true,
        disableGlobalAuthGuard: false,
      }),
    }),
  ],
})
export class AuthModule {}
