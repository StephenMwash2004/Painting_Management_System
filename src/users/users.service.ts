import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateUsersDto } from './dto/create-user.dto.js';
import { UpdateUsersDto } from './dto/update-user.dto.js';


@Injectable()
export class UsersService {
    constructor(private readonly prisma:PrismaService){}
    async findAll(){
       const user=await this.prisma.user.findMany();
       return user;
    }
    async findOne(id:number){
        const user=await this.prisma.user.findUnique({
            where:{id}
        });
        return user;
    }

    async create(data:CreateUsersDto){
        const existingUser= await this.prisma.user.findUnique({
            where:{email:data.email},
        });

         if (existingUser) {
            throw new ConflictException('User already exists');
        }

        return this.prisma.user.create({
            data:{
                name:data.name,
                email:data.email,
                password:data.password,
                data:data.role
            }
        })
    }
    async update(id:number, data:UpdateUsersDto){
        const existingUser= await this.prisma.user.findUnique({
            where:{id,}
        });
        if(!existingUser){
            throw new NotFoundException('User not found');
        }
        return this.prisma.user.update({
            where:{id},
            data:{
                data,
            }
        })
    }

    async remove(id:number){
        const existingUser= await this.prisma.user.findUnique({
            where:{id,}
        });
        if(!existingUser){
            throw new NotFoundException('User not found');
        }
        return this.prisma.user.delete({
            where:{id}
        })
    }
}
