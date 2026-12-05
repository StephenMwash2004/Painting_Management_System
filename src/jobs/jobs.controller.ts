import { Controller, Get,Post,Put,Delete,Body,Param,ParseIntPipe, UseGuards} from '@nestjs/common';
import { JobsService } from './jobs.service.js';
import { CreateJobsDto } from './dto/create-jobs.dto.js';
import { Roles } from '../auth/decorators/roles.decorator.js';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { RolesGuard } from '../auth/guards/roles.guard.js';

@Controller('jobs')
export class JobsController {
    constructor(private readonly jobsService:JobsService){}

    @UseGuards(JwtAuthGuard, RolesGuard)
    @Roles('ADMIN','CUSTOMER')
    @Get()
    findAll(){
        return this.jobsService.findAll();
    }

    @UseGuards(JwtAuthGuard, RolesGuard)
    @Roles('PAINTER')
    @Get(':id')
    findOne(@Param('id', ParseIntPipe) id:number){
        return this.jobsService.findOne(id);
    }
    @UseGuards(JwtAuthGuard, RolesGuard)
    @Roles('CUSTOMER')
    @Post()
    createCustomer(@Body() data:CreateJobsDto){
        return this.jobsService.create(data);
    }

    @Put(':id')
    updateCustomer(@Param('id', ParseIntPipe) id:number, @Body() data:CreateJobsDto){
        return this.jobsService.update(id, data);
    }

    @Delete(':id')
    removeCustomer(@Param('id',ParseIntPipe) id:number){
        return this.jobsService.remove(id);
    }
}
