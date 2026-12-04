import { ConflictException, Injectable, NotFoundException, UnauthorizedException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { RegisterDto } from './dto/create-user.dto.js';
import * as bcrypt from 'bcryptjs';
import { LoginDto } from './dto/login.dto.js';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
    constructor(private readonly prisma:PrismaService, private readonly jwtService: JwtService,){}
    // Register user
    async register(data: RegisterDto) {

        // Check duplicate email
        const existingUser =await this.prisma.user.findUnique({
            where: {
            email: data.email,
            },
        });


        if (existingUser) {
            throw new ConflictException('Email already exists');
        }



        // Hash password
        const hashedPassword =await bcrypt.hash(data.password, 10);

        // Create user
        const user =await this.prisma.user.create({

            data: {
            name: data.name,
            email: data.email,
            password: hashedPassword,
            role: data.role,
            },


            select: {
            id: true,
            name: true,
            email: true,
            role: true,
            createdAt: true,
            },
        });



        return {
        message: 'User registered successfully',
        user,
        };
    }





    // Login user
    async loginIn(data: LoginDto) {


        // Find user
        const user =await this.prisma.user.findUnique({
            where: {
            email: data.email,
            },
        });



        if (!user) {
            throw new UnauthorizedException('Invalid email or password');
        }



        // Compare passwords
        const passwordMatch =await bcrypt.compare(data.password,user.password);

        if (!passwordMatch) {
            throw new UnauthorizedException('Invalid email or password');
        }


        // Create JWT payload
        const payload = {
            sub: user.id,
            email: user.email,
            role: user.role,
        };



        // Generate token
        const token =await this.jwtService.signAsync(payload);

        return {

        message: 'Login successful',

        access_token: token,

        user: {

            id: user.id,
            name: user.name,
            email: user.email,
            role: user.role,

        },
        };
    }





    // Find user for JWT validation
    async validateUser(id: number) {
        return this.prisma.user.findUnique({

        where: {
            id,
        },

        select: {
            id: true,
            name: true,
            email: true,
            role: true,

        },
        });
    }
}
