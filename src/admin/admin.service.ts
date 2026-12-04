import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateAdminDto } from './dto/create-admin.dto.js';
import { UpdateAdminDto } from './dto/update-admin.dto.js';

@Injectable()
export class AdminService {
    constructor(private readonly prisma:PrismaService){}
     // Create Admin
    async create(data: CreateAdminDto) {

        // Check if user exists
        const user = await this.prisma.user.findUnique({
            where: {
                id: data.userId,
            },
        });


        if (!user) {
        throw new NotFoundException(
            `User with ID ${data.userId} not found`,
        );
        }


        // Check if user already has admin profile
        const existingAdmin =await this.prisma.admin.findUnique({
            where: {
            userId: data.userId,
            },
        });


        if (existingAdmin) {
        throw new ConflictException('User already has an admin profile');
        }


        // Check phone number
        const phoneExists =await this.prisma.admin.findUnique({
            where: {
            phone: data.phone,
            },
        });


        if (phoneExists) {
            throw new ConflictException('Phone number already exists');
        }


        return this.prisma.admin.create({
        data: {
            fullName: data.fullName,
            phone: data.phone,

            user: {
            connect: {
                id: data.userId,
            },
            },
        },

        include: {
            user: true,
        },
        });
    }




    // Get all admins
    async findAll() {

        return this.prisma.admin.findMany({

        include: {
            user: true,
        },

        orderBy: {
            adminId: 'desc',
        },
        });
    }





    // Get single admin
    async findOne(id: number) {

        const admin =await this.prisma.admin.findUnique({

            where: {
            adminId: id,
            },

            include: {
            user: true,
            },
        });


        if (!admin) {
        throw new NotFoundException(`Admin with ID ${id} not found`);
        }


        return admin;
    }





    // Update Admin
    async update(id: number,data: UpdateAdminDto) {

        await this.findOne(id);

        if (data.phone) {

        const existingPhone =
            await this.prisma.admin.findFirst({

            where: {
                phone: data.phone,

                NOT: {
                adminId: id,
                },
            },
            });


        if (existingPhone) {
            throw new ConflictException(
            'Phone number already exists',
            );
        }
        }


        return this.prisma.admin.update({

        where: {
            adminId: id,
        },

        data,

        include: {
            user: true,
        },
        });
    }



    // Delete Admin
    async remove(id: number) {

        await this.findOne(id);

        return this.prisma.admin.delete({

        where: {
            adminId: id,
        },
        });
    }
}
