import { Body, Controller, Delete, Get, Param, ParseIntPipe, Post, Patch, UseGuards } from '@nestjs/common';
import { JobAssignmentsService } from './job-assignments.service.js';
import { CreateJobAssignmentDto } from './dto/create-job-assignment.dto.js';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { RolesGuard } from '../auth/guards/roles.guard.js';
import { Roles } from '../auth/decorators/roles.decorator.js';
import { UpdateJobAssignmentDto } from './dto/update-job-assignment.dto.js';

@Controller('job-assignments')
export class JobAssignmentsController {
    constructor(private readonly jobAssignmentService:JobAssignmentsService){}
    @Get()
    findAll(){
        return this.jobAssignmentService.findAll();
    }
    @Get(':id')
    findOne(@Param('id', ParseIntPipe) id:number){
        return this.jobAssignmentService.findOne(id);
    }
    @UseGuards(JwtAuthGuard, RolesGuard)
    @Roles('ADMIN')
    @Post()
    createCustomer(@Body() data:CreateJobAssignmentDto){
        return this.jobAssignmentService.create(data);
    }

    @UseGuards(JwtAuthGuard, RolesGuard)
    @Roles('PAINTER')
    @Patch(':id')
    updateCustomer(@Param('id', ParseIntPipe) id:number, @Body() data:UpdateJobAssignmentDto){
        return this.jobAssignmentService.update(id, data);
    }

    @Delete(':id')
    removeCustomer(@Param('id',ParseIntPipe) id:number){
        return this.jobAssignmentService.remove(id);
    }
}
