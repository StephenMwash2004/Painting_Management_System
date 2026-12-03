import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateJobsDto } from './dto/create-jobs.dto.js';

@Injectable()
export class JobsService {
    constructor(private readonly prisma:PrismaService){}
    findAll(){
        // return this.prisma.customer.findMany()
    }
    findOne(id:number){

    }
    create(data:CreateJobsDto){

    }
    update(id:number, data:CreateJobsDto){

    }

    remove(id:number){

    }
}
