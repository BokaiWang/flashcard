import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service.js';
import { Can } from '@nestjs/authorization';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  @Can.Anyone()
  getHello(): string {
    return this.appService.getHello();
  }
}
