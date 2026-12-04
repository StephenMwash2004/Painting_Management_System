import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { UpdatePainterDto } from './dto/update-painters.dto.js';
import { CreatePaintersDto } from './dto/create-painters.dto.js';

@Injectable()
export class PaintersService {
    constructor(private readonly prisma:PrismaService){}
    // Create painter
    async create(data: CreatePaintersDto) {

        // Check user exists
        const user = await this.prisma.user.findUnique({
            where: {
                id: data.userId,
            },
        });

        if (!user) {
            throw new NotFoundException(`User with ID ${data.userId} not found`);
        }


        // Check if user already has painter profile
        const existingPainter =await this.prisma.painter.findUnique({
            where: {
                userId: data.userId,
            },
        });


        if (existingPainter) {
            throw new ConflictException('User already has a painter profile');
        }


        // Check phone number
        const phoneExists =await this.prisma.painter.findUnique({
            where: {
                phone: data.phone,
            },
        });


        if (phoneExists) {
            throw new ConflictException('Phone number already exists');
        }


        return this.prisma.painter.create({
        data: {
            fullName: data.fullName,
            phone: data.phone,
            specialization: data.specialization,
            experienceYears: data.experienceYears,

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



    // Get all painters
    async findAll() {

        return this.prisma.painter.findMany({
        include: {
            user: true,

            assignments: {
            include: {
                job: true,
            },
            },
        },

        orderBy: {
            painterID: 'desc',
        },
        });
    }



    // Get single painter
    async findOne(id: number) {

        const painter=await this.prisma.painter.findUnique({
            where: {
            painterID: id,
            },

            include: {
            user: true,

            assignments: {
                include: {
                job: true,
                },
            },
            },
        });


        if (!painter) {
            throw new NotFoundException(`Painter with ID ${id} not found`);
        }


        return painter;
    }



    // Update painter
    async update(id: number,data: UpdatePainterDto) {

        await this.findOne(id);

        if (data.phone) {

        const existingPhone =
            await this.prisma.painter.findFirst({
            where: {
                phone: data.phone,

                NOT: {
                painterID: id,
                },
            },
            });


        if (existingPhone) {
            throw new ConflictException('Phone number already exists');
        }
        }


        return this.prisma.painter.update({
        where: {
            painterID: id,
        },

        data,

        include: {
            user: true,
        },
        });
    }



    // Delete painter
    async remove(id: number) {

        await this.findOne(id);


        return this.prisma.painter.delete({
        where: {
            painterID: id,
        },
        });
    }
}
