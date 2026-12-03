import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateQuotationsDto } from './dto/create-quaotations.dto.js';
import { UpdateQuotationDto } from './dto/update-quotations.dto.js';

@Injectable()
export class QuaotationsService {
    constructor(private readonly prisma:PrismaService){}

     findAll(){
        
    }
    findOne(id:number){

    }

    create(data:CreateQuotationsDto){

    }
    update(id:number, data:UpdateQuotationDto){

    }

    remove(id:number){

    }
}
