import { Body, Controller, Delete, Get, Param, ParseIntPipe, Post, Put } from '@nestjs/common';
import { JobAssignmentsService } from './job-assignments.service.js';
import { CreateJobAssignmentDto } from './dto/create-job-assignment.dto.js';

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
    @Post()
    createCustomer(@Body() data:CreateJobAssignmentDto){
        return this.jobAssignmentService.create(data);
    }

    @Put(':id')
    updateCustomer(@Param('id', ParseIntPipe) id:number, @Body() data:CreateJobAssignmentDto){
        return this.jobAssignmentService.update(id, data);
    }

    @Delete(':id')
    removeCustomer(@Param('id',ParseIntPipe) id:number){
        return this.jobAssignmentService.remove(id);
    }
}
