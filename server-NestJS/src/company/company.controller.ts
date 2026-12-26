import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import { CompanyService } from './company.service.js';
import { Session, type UserSession } from '@thallesp/nestjs-better-auth';
import { CreateOrJoinCompanyDto } from './dto/join-or-create-company.dto.js';
import { CompanyMembersDto } from './dto/company-members.dto.js';
import { CreateMemberDto } from './dto/create-member.dto.js';
import { CompanyRole } from '../guards/companyRole.guard.js';
import { CompanyRoles } from '../decorators/company-roles.decorator.js';

@Controller('company')
export class CompanyController {
  constructor(private readonly companyService: CompanyService) {}

  @Post('/join-or-create')
  createOrJoinCompany(
    @Session() session: UserSession,
    @Body() dto: CreateOrJoinCompanyDto,
  ) {
    return this.companyService.joinOrCreate(session.user.id, dto);
  }

  @Get('/user-companies')
  getUserCompanies(@Session() session: UserSession) {
    return this.companyService.getUserCompanies(session.user.id);
  }

  @Get('/:companyId/memberships')
  getCompanyMemberships(
    @Session() session: UserSession,
    @Param('companyId') companyId: string,
    @Query('limit') limit: string,
    @Query('cursorId') cursorId?: string,
  ) {
    return this.companyService.getCompanyMembers(session.user.id, {
      companyId,
      limit,
      cursorId,
    });
  }

  @Post('/:companyId/memberships')
  @UseGuards(CompanyRole)
  @CompanyRoles('owner', 'admin')
  createMembership(
    @Param('companyId') companyId: string,
    @Body() dto: CreateMemberDto,
  ) {
    return this.companyService.createMembership(companyId, dto);
  }

  @Delete('/:companyId/memberships')
  @UseGuards(CompanyRole)
  @CompanyRoles('owner', 'admin')
  deleteMembership(
    @Session() session: UserSession,
    @Param('companyId') companyId: string,
    @Query('memberId') memberId: string,
  ) {
    return this.companyService.deleteMembership(
      session.user.id,
      companyId,
      memberId,
    );
  }

  @Get('/:companyId/tasks')
  @UseGuards(CompanyRole)
  @CompanyRoles('owner', 'admin', 'member')
  getCompanyTasks(
    @Param('companyId') companyId: string,
    @Query('limit') limit: string,
    @Query('cursor') cursor?: string,
  ) {
    return this.companyService.getTasks(companyId, limit, cursor);
  }

  @Get('/:companyId/tasks-count')
  @UseGuards(CompanyRole)
  @CompanyRoles('owner', 'admin', 'member')
  getCompanyTasksCount(@Param('companyId') companyId: string) {
    return this.companyService.getTasksCount(companyId);
  }

  @Get('/:companyId/timeline')
  @UseGuards(CompanyRole)
  @CompanyRoles('owner', 'admin', 'member')
  getCompanyTimeline(@Param('companyId') companyId: string) {
    return this.companyService.getTimeline(companyId);
  }

  @Get('/:companyId/availability')
  @UseGuards(CompanyRole)
  @CompanyRoles('owner', 'admin', 'member')
  getCompanyAvailability(@Param('companyId') companyId: string) {
    return this.companyService.getAvailability(companyId);
  }
}
