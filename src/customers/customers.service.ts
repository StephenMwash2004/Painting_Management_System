import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateCustomerDto } from './dto/create-customer.dto.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { UpdateCustomerDto } from './dto/update-customer.dto.js';

@Injectable()
export class CustomersService {
    constructor(private readonly prisma:PrismaService){}
   async findAll(){
        const admin=await this.prisma.customer.findMany()
        return admin;
    }
    async findOne(customerId:number){
        const existingAdmin=await this.prisma.customer.findUnique({
            where:{customerId}
        });
        return existingAdmin;
    }
    async create(data:CreateCustomerDto){
        const existingAdmin=await this.prisma.customer.findFirst({
            where:{fullName:data.fullName}
        });
        if(existingAdmin){
            throw new ConflictException('The Admin exists');
        }
        return this.prisma.admin.create({
            data:{
                fullName:data.fullName,
                phone:data.phone,
                address:data.address,
                userId:data.userId,
            }
        });
    }
    async update(customerId:number, data:UpdateCustomerDto){
        const existingAdmin=await this.prisma.customer.findUnique({
            where:{customerId}
        });
        if(!existingAdmin){
            throw new NotFoundException('The admin does not exists')
        }
        return this.prisma.customer.update({
            where:{customerId},
            data,
        })
    }

    async remove(customerId:number){
        const existingAdmin=await this.prisma.customer.findUnique({
            where:{customerId}
        });
        if(!existingAdmin){
            throw new NotFoundException('The admin does not exists')
        }
        return this.prisma.customer.delete({
            where:{customerId}
        })
    }
}
