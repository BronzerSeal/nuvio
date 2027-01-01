import { Body, Controller, Get, Patch, Query } from '@nestjs/common';
import { UserService } from './user.service.js';
import { Session, type UserSession } from '@thallesp/nestjs-better-auth';
import { GetUserCompaniesDto } from './dto/getUserCompanies.dto.js';
import { SearchUsersDto } from './dto/searchUsers.dto.js';
import { UpdateUserDto } from './dto/updateUser.dto.js';

@Controller('user')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Get('/me/companies')
  getCompanies(
    @Session() session: UserSession,
    @Query() query: GetUserCompaniesDto,
  ) {
    return this.userService.userCompanies(session.user.id, query);
  }

  @Get()
  searchUsers(@Session() session: UserSession, @Query() query: SearchUsersDto) {
    return this.userService.searchUsers(session.user.id, query);
  }

  @Get('/me')
  getMe(@Session() session: UserSession) {
    return this.userService.getMe(session.user.id);
  }

  @Patch('/me')
  updateMe(@Session() session: UserSession, @Body() userData: UpdateUserDto) {
    return this.userService.updateMe(session.user.id, userData);
  }
}
