import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Body,
  Param,
  ParseIntPipe,
  UseGuards,
  Request,
} from '@nestjs/common';
import type { Request as ExpressRequest } from 'express';
import { JobsService } from './jobs.service.js';
import { CreateJobsDto } from './dto/create-jobs.dto.js';
import { UpdateJobsDto } from './dto/update-jobs.dto.js';
import { Roles } from '../auth/decorators/roles.decorator.js';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { RolesGuard } from '../auth/guards/roles.guard.js';

@Controller('jobs')
export class JobsController {
  constructor(private readonly jobsService: JobsService) {}

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN', 'CUSTOMER','PAINTER')
  @Get()
  findAll(@Request() req: ExpressRequest) {
    return this.jobsService.findAll(req.user as any);
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN', 'CUSTOMER', 'PAINTER')
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.jobsService.findOne(id);
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('CUSTOMER')
  @Post()
  createCustomer(@Body() data: CreateJobsDto) {
    return this.jobsService.create(data);
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN')
  @Patch(':id/review-decision')
  reviewDecision(
    @Param('id', ParseIntPipe) id: number,
    @Body() data: UpdateJobsDto,
  ) {
    return this.jobsService.update(id, data);
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN')
  @Delete(':id')
  removeCustomer(@Param('id', ParseIntPipe) id: number) {
    return this.jobsService.remove(id);
  }
}
