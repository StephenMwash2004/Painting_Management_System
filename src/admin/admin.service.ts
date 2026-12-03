import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateAdminDto } from './dto/create-admin.dto.js';
import { UpdateAdminDto } from './dto/update-admin.dto.js';

@Injectable()
export class AdminService {
    constructor(private readonly prisma:PrismaService){}
    async findAll(){
        const admin=await this.prisma.admin.findMany()
        return admin;
    }
    async findOne(adminId:number){
        const existingAdmin=await this.prisma.admin.findUnique({
            where:{adminId}
        });
        return existingAdmin;
    }
    async create(data:CreateAdminDto){
        const existingAdmin=await this.prisma.admin.findFirst({
            where:{fullName:data.fullName}
        });
        if(existingAdmin){
            throw new ConflictException('The Admin exists')
        }
        return this.prisma.admin.create({
            data:{
                fullName:data.fullName,
                phone:data.phone,
                userId:data.userId,
            }
        });
    }
    async update(adminId:number, data:UpdateAdminDto){
        const existingAdmin=await this.prisma.admin.findUnique({
            where:{adminId}
        });
        if(!existingAdmin){
            throw new NotFoundException('The admin does not exists')
        }
        return this.prisma.admin.update({
            where:{adminId},
            data,
        })
    }

    async remove(adminId:number){
         const existingAdmin=await this.prisma.admin.findUnique({
            where:{adminId}
        });
        if(!existingAdmin){
            throw new NotFoundException('The admin does not exists')
        }
        return this.prisma.admin.delete({
            where:{adminId}
        })
    }
}
