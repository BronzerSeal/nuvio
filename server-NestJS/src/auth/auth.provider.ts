import { createAuth } from './auth.js';
import { PrismaService } from '../prisma/prisma.service.js';

export const authProvider = {
  provide: 'BETTER_AUTH',
  useFactory: (prisma: PrismaService) => createAuth(prisma),
  inject: [PrismaService],
};
