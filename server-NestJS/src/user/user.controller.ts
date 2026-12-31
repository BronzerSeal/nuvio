import { Controller, Get } from '@nestjs/common';
import { UserService } from './user.service.js';
import { Session, type UserSession } from '@thallesp/nestjs-better-auth';

@Controller('user')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Get('/me')
  getMe(@Session() session: UserSession) {
    return this.userService.getMe(session.user.id);
  }
}
