import { Module } from '@nestjs/common';
import { DashboardService } from './dashboard.service.js';
import { DashboardController } from './dashboard.controller.js';
import { DatabaseModule } from '../database/database.module.js';
import { DashboardPolicy } from './dashboard-policy.js';

@Module({
  imports: [DatabaseModule],
  controllers: [DashboardController],
  providers: [DashboardService, DashboardPolicy],
})
export class DashboardModule {}
