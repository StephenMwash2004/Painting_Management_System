import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreatePaymentsDto } from './dto/create-payments.dto.js';
import { UpdatePaymentsDto } from './dto/update-payments.dto.js';

@Injectable()
export class PaymentsService {
    constructor(private readonly prisma:PrismaService){}
    findAll(){
        // return this.prisma.customer.findMany()
    }
    findOne(id:number){

    }
    create(data:CreatePaymentsDto){

    }
    update(id:number, data:UpdatePaymentsDto){

    }

    remove(id:number){

    }
}
