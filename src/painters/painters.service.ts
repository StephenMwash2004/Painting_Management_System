import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { UpdatePainterDto } from './dto/update-painters.dto.js';
import { CreatePaintersDto } from './dto/create-painters.dto.js';

@Injectable()
export class PaintersService {
    constructor(private readonly prisma:PrismaService){}
    async findAll(){
        const painter= await this.prisma.painter.findMany();
        return painter;
    }
    async findOne(painterID:number){
          const existingpainter=await this.prisma.painter.findUnique({
            where:{painterID}
        });
        return existingpainter;
    }

    async create(data:CreatePaintersDto){
        const existingpainter=await this.prisma.painter.findFirst({
            where:{fullName:data.fullName}
        });
        if(existingpainter){
            throw new ConflictException('User already exists');
        }
        return this.prisma.painter.create({
            data:{
                fullName:data.fullName,
                phone:data.phone,
                specialization:data.specialization,
                experienceYears:data.experienceYears,
                userId:data.userId
            }
        });
    }
    async update(painterID:number, data:UpdatePainterDto){
        const existingpainter=await this.prisma.painter.findFirst({
            where:{fullName:data.fullName}
        });

        if(!existingpainter){
            throw new NotFoundException('Painter not found');
        }
        return this.prisma.painter.update({
            where:{painterID},
            data,
        })
    }

    async remove(painterID:number){
        const existingpainter=await this.prisma.painter.findUnique({
            where:{painterID}
        });

        if(!existingpainter){
            throw new NotFoundException('Painter not found');
        }
        return this.prisma.painter.delete({
            where:{painterID}
        })
    }
}
