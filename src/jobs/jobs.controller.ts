import { Controller, Get,Post,Put,Delete,Body,Param,ParseIntPipe} from '@nestjs/common';
import { JobsService } from './jobs.service.js';
import { CreateJobsDto } from './dto/create-jobs.dto.js';

@Controller('jobs')
export class JobsController {
    constructor(private readonly jobsService:JobsService){}

    @Get()
    findAll(){
        return this.jobsService.findAll();
    }
    @Get(':id')
    findOne(@Param('id', ParseIntPipe) id:number){
        return this.jobsService.findOne(id);
    }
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
