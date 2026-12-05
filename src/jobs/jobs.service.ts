import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateJobsDto } from './dto/create-jobs.dto.js';
import { UpdateJobsDto } from './dto/update-jobs.dto.js';
import { Status } from '../generated/prisma/enums.js';


@Injectable()
export class JobsService {
    constructor(private readonly prisma:PrismaService){}
    // Create Job
    async create(data: CreateJobsDto) {
        
        // Check if customer exists
        const customer = await this.prisma.customer.findUnique({
            where: {
                customerId: data.customerId,
            },
        });

        if (!customer) {
            throw new NotFoundException(`Customer with ID ${data.customerId} not found`);
        }

        return this.prisma.paintingJob.create({
        data: {
            propertyAddress: data.propertyAddress,
            propertyType: data.propertyType,
            paintingType:data.paintingType,
            estimatedCost: data.estimatedCost,
            cost: data.cost,
            description: data.description,
            startDate: data.startDate,
            endDate: data.endDate,
            Status:Status.PENDING,

            customer: {
            connect: {
                customerId: data.customerId,
            },
            },
        },

        include: {
            customer: true,
        },
        });
    }

    
        // Get all jobs
        async findAll(user?: { userId?: number; id?: number; sub?: number; role?: string }) {
            const userId = user?.userId ?? user?.id ?? user?.sub;

            return this.prisma.paintingJob.findMany({
                where: user?.role === 'CUSTOMER'
                    ? {
                        customer: {
                            userId,
                        },
                    }
                    : undefined,
                include: {
                    customer: true,
                    quotations: true,
                    payments: true,
                    jobMaterials: {
                        include: {
                            material: true,
                        },
                    },
                    jobAssignments: {
                        include: {
                            painter: true,
                        },
                    },
                },
                orderBy: {
                    createdAt: 'desc',
                },
            });
        }

    // Get one job
    async findOne(id: number) {
        const job = await this.prisma.paintingJob.findUnique({
        where: {
            jobID: id,
        },

        include: {
            customer: true,
            quotations: true,
            payments: true,
            jobMaterials: {
            include: {
                material: true,
            },
            },
            jobAssignments: {
            include: {
                painter: true,
            },
            },
        },
        });

        if (!job) {
            throw new NotFoundException(`Painting Job with ID ${id} not found`);
        }

        return job;
    }

    // Update Job
    async update(id: number, data: UpdateJobsDto) {
        await this.findOne(id);

        if (data.customerId) {
        const customer = await this.prisma.customer.findUnique({
            where: {
            customerId: data.customerId,
            },
        });

        if (!customer) {
            throw new NotFoundException(
            `Customer with ID ${data.customerId} not found`,
            );
        }
        }

        return this.prisma.paintingJob.update({
        where: {
            jobID: id,
        },

        data: {
            propertyAddress: data.propertyAddress,
            propertyType: data.propertyType,
            paintingType: data.paintingType,
            estimatedCost: data.estimatedCost,
            cost: data.cost,
            description: data.description,
            startDate: data.startDate,
            endDate: data.endDate,
            Status: data.status,

            ...(data.customerId && {
            customer: {
                connect: {
                customerId: data.customerId,
                },
            },
            }),
        },

        include: {
            customer: true,
        },
        });
    }

    // Delete Job
    async remove(id: number) {
        await this.findOne(id);

        return this.prisma.paintingJob.delete({
        where: {
            jobID: id,
        },
        });
    }
}
