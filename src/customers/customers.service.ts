import { Injectable } from '@nestjs/common';
import { CreateCustomerDto } from './dto/create-customer.dto.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { UpdateCustomerDto } from './dto/update-customer.dto.js';

@Injectable()
export class CustomersService {
    constructor(private readonly prisma:PrismaService){}
    findAll(){
        // return this.prisma.customer.findMany()
    }
    findOne(id:number){

    }
    create(data:CreateCustomerDto){

    }
    update(id:number, data:UpdateCustomerDto){

    }

    remove(id:number){

    }
}
