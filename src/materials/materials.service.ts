import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateMaterialsDto } from './dto/create-materials.dto.js';
import { UpdateMaterialDto } from './dto/update-materials.dto.js';

@Injectable()
export class MaterialsService {
    constructor(private readonly prisma:PrismaService){}
     findAll(){
            // return this.prisma.customer.findMany()
        }
    findOne(id:number){

    }
    create(data:CreateMaterialsDto){

    }
    update(id:number, data:UpdateMaterialDto){

    }

    remove(id:number){

    }
}
