import { Controller, Get } from '@nestjs/common';
import { DashboardService } from './dashboard.service.js';
import { CurrentUser } from '@nestjs/authentication';
import { type AuthenticatedUser } from '../auth/types.js';
import { Can } from '@nestjs/authorization';

@Controller('dashboard')
export class DashboardController {
  constructor(private readonly dashboardService: DashboardService) {}

  @Get()
  @Can.Anyone()
  findAll(@CurrentUser() user: AuthenticatedUser) {
    return this.dashboardService.getDashboardInfo(user.id);
  }
}
