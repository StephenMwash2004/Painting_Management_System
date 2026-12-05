import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateUsersDto } from './dto/create-user.dto.js';
import { UpdateUsersDto } from './dto/update-user.dto.js';
import { Role } from '../generated/prisma/browser.js';


@Injectable()
export class UsersService {
    constructor(private readonly prisma:PrismaService){}

    async create(data: CreateUsersDto) {
    const existingUser = await this.prisma.user.findUnique({
        where: { email: data.email },
    });

    if (existingUser) {
        throw new ConflictException('Email already exists');
    }

    if (data.role === Role.ADMIN && data.phone) {
        const phoneExists = await this.prisma.admin.findUnique({
        where: { phone: data.phone },
        });
        if (phoneExists) {
        throw new ConflictException('Phone number already exists');
        }
    }

    return this.prisma.user.create({
        data: {
        name: data.name,
        email: data.email,
        password: data.password,
        role: data.role,
        ...(data.role === Role.ADMIN &&
            data.phone && {
            admin: {
                create: {
                fullName: data.name,
                phone: data.phone,
                },
            },
            }),
        },
        select: {
        id: true,
        name: true,
        email: true,
        role: true,
        admin: true,
        createdAt: true,
        },
    });
    }



    // Get all users
    async findAll() {

        return this.prisma.user.findMany({

            select: {
                id: true,
                name: true,
                email: true,
                role: true,
                createdAt: true,

                admin: true,
                customer: true,
                painter: true,
            },

            orderBy: {
                createdAt: 'desc',
            },
        });
    }




    // Get single user
    async findOne(id: number) {

        const user =await this.prisma.user.findUnique({

            where: {
                id,
            },

            select: {
            id: true,
            name: true,
            email: true,
            role: true,

            admin: true,
            customer: true,
            painter: true,

            createdAt: true,
            updatedAt: true,
            },
        });



        if (!user) {
            throw new NotFoundException(`User with ID ${id} not found`);
        }


        return user;
    }




    // Find user by email
    async findByEmail(email: string) {

        return this.prisma.user.findUnique({
            where: {
                email,
            },
        });
    }




    // Update user
    async update(id: number,data: UpdateUsersDto) {

        await this.findOne(id);


        if (data.email) {

        const existingEmail =await this.prisma.user.findFirst({

            where: {
                email: data.email,

                NOT: {
                id,
                },
            },
            });


            if (!existingEmail) {
                throw new ConflictException('Email does not exists');
            }
        }



        return this.prisma.user.update({

        where: {
            id,
        },

        data,

        select: {
            id: true,
            name: true,
            email: true,
            role: true,
            updatedAt: true,
        },
        });
    }




    // Delete user
    async remove(id: number) {

        await this.findOne(id);

        return this.prisma.user.delete({
            where: {
                id,
            },
        });
    }
}
