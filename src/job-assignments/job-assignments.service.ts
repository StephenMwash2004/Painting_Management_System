import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateJobAssignmentDto } from './dto/create-job-assignment.dto.js';

@Injectable()
export class JobAssignmentsService {
    constructor(private readonly prisma:PrismaService){}
    findAll(){
        // return this.prisma.customer.findMany()
    }
    findOne(id:number){

    }
    create(data:CreateJobAssignmentDto){

    }
    update(id:number, data:CreateJobAssignmentDto){

    }

    remove(id:number){

    }
}
