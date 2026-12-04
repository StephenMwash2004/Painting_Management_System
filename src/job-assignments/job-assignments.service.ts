import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateJobAssignmentDto } from './dto/create-job-assignment.dto.js';
import { AssignmentStatus } from '../../generated/prisma/enums.js';
import { UpdateJobAssignmentDto } from './dto/update-job-assignment.dto.js';

@Injectable()
export class JobAssignmentsService {
    constructor(private readonly prisma:PrismaService){}
      // Create job assignment
    async create(data: CreateJobAssignmentDto) {

        // Check if job exists
        const job = await this.prisma.paintingJob.findUnique({
            where: {
                jobID: data.jobId,
            },
        });

        if (!job) {
            throw new NotFoundException(`Painting job with ID ${data.jobId} not found`);
        }


        // Check if painter exists
        const painter = await this.prisma.painter.findUnique({
            where: {
                painterID: data.painterId,
            },
        });

        if (!painter) {
            throw new NotFoundException(`Painter with ID ${data.painterId} not found`);
        }


        // Prevent duplicate assignment
        const existingAssignment= await this.prisma.jobAssignment.findFirst({
            where: {
                jobId: data.jobId,
                painterId: data.painterId,
            },
        });


        if (existingAssignment) {
            throw new ConflictException('Painter is already assigned to this job');
        }


        return this.prisma.jobAssignment.create({
        data: {
            assignedDate: data.assignedDate,
            assignmentStatus:AssignmentStatus.ACTIVE,

            job: {
                connect: {
                    jobID: data.jobId,
                },
            },

            painter: {
                connect: {
                    painterID: data.painterId,
                },
            },
        },

        include: {
            job: true,
            painter: true,
        },
        });
    }



    // Get all assignments
    async findAll() {
        return this.prisma.jobAssignment.findMany({
        include: {
            job: true,
            painter: true,
        },

        orderBy: {
            assignedDate: 'desc',
        },
        });
    }



    // Get single assignment
    async findOne(id: number) {

        const assignment =await this.prisma.jobAssignment.findUnique({
            where: {
                assignmentId: id,
            },

            include: {
            job: true,
            painter: true,
            },
        });


        if (!assignment) {
            throw new NotFoundException(`Job assignment with ID ${id} not found`);
        }

        return assignment;
    }



    // Update assignment
    async update(id: number,data: UpdateJobAssignmentDto) {

        await this.findOne(id);

        return this.prisma.jobAssignment.update({
        where: {
            assignmentId: id,
        },

        data: {
            assignmentStatus:
            data.assignmentStatus,

            ...(data.painterId && {
            painter: {
                connect: {
                painterID: data.painterId,
                },
            },
            }),

            ...(data.jobId && {
            job: {
                connect: {
                jobID: data.jobId,
                },
            },
            }),
        },

        include: {
            job: true,
            painter: true,
        },
        });
    }



    // Delete assignment
    async remove(id: number) {

        await this.findOne(id);

        return this.prisma.jobAssignment.delete({
        where: {
            assignmentId: id,
        },
        });
    }
}
