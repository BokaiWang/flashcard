import { Controller, Get, ParseDatePipe, Query } from '@nestjs/common';
import { DashboardService } from './dashboard.service.js';
import { CurrentUser } from '@nestjs/authentication';
import { type AuthenticatedUser } from '../auth/types.js';
import { Can } from '@nestjs/authorization';
import { DashboardPolicy } from './dashboard-policy.js';

@Controller('dashboard')
export class DashboardController {
  constructor(private readonly dashboardService: DashboardService) {}

  @Get()
  @Can(DashboardPolicy, 'readDashboardInfo')
  findAll(@CurrentUser() user: AuthenticatedUser) {
    return this.dashboardService.getDashboardInfo(user.id);
  }

  @Get('learningActivity')
  @Can(DashboardPolicy, 'readLearningActivity')
  findAllStudyActivities(
    @CurrentUser() user: AuthenticatedUser,
    @Query('startDate', ParseDatePipe) startDate: Date,
  ) {
    return this.dashboardService.getLearningActivity(user.id, startDate);
  }
}
