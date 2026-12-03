import { ConflictException, Injectable, NotFoundException, UnauthorizedException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { RegisterDto } from './dto/create-user.dto.js';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
    constructor(private readonly prisma:PrismaService){}

    async signUp(data:RegisterDto){
        const existingUser= await this.prisma.user.findUnique({
            where:{
                email:data.email,
            }
        })
        if(existingUser){
            throw new ConflictException('User already exists');
        }

        const hashPassword= await bcrypt.hash(data.password,10);
        return this.prisma.user.create({
            data:{
                name:data.name,
                email:data.email,
                password:hashPassword,
                Role:data.role
            }
        })
    }
    async signIn(data:RegisterDto){
        const user=await this.prisma.user.findUnique({
            where:{email:data.email}
        })
        if(!user){
            throw new NotFoundException('User not found');
        }
        const matchedPassword= await bcrypt.compare(data.password,user.password)
        if(!matchedPassword){
            throw new UnauthorizedException('Invalid credentials');
        }
        return user
    }
}
