import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateQuotationsDto } from './dto/create-quaotations.dto.js';
import { UpdateQuotationDto } from './dto/update-quotations.dto.js';

@Injectable()
export class QuaotationsService {
    constructor(private readonly prisma:PrismaService){}

        async create(data: CreateQuotationsDto) {
        // Check whether the job exists
        const job = await this.prisma.paintingJob.findUnique({
            where: {
                jobID: data.jobId,
            },
        });

        if (!job) {
            throw new NotFoundException(`Painting Job with ID ${data.jobId} not found`);
        }

        // Check whether a quotation already exists
        const existingQuotation = await this.prisma.quotation.findUnique({
            where: {
                jobId: data.jobId,
            },
        });

        if (existingQuotation) {
            throw new ConflictException('A quotation already exists for this job');
        }

        const totalAmount =Number(data.laborCost) + Number(data.materialCost);

        return this.prisma.quotation.create({
        data: {
            quotationDate: data.quotationDate,
            laborCost: data.laborCost,
            materialCost: data.materialCost,
            totalAmount,
            job: {
            connect: {
                jobID: data.jobId,
            },
            },
        },
        include: {
            job: true,
        },
        });
    }

    // Get all quotations
    async findAll() {
        return this.prisma.quotation.findMany({
        include: {
            job: true,
        },
        orderBy: {
            quotationDate: 'desc',
        },
        });
    }

    // Get one quotation
    async findOne(id: number) {
        const quotation = await this.prisma.quotation.findUnique({
        where: {
            quotationId: id,
        },
        include: {
            job: true,
        },
        });

        if (!quotation) {
            throw new NotFoundException(`Quotation with ID ${id} not found`);
        }

        return quotation;
    }

    // Update quotation
    async update(id: number, data: UpdateQuotationDto) {
        await this.findOne(id);

        const quotation = await this.prisma.quotation.findUnique({
            where: {
                quotationId: id,
            },
        });

        let laborCost = Number(quotation!.laborCost);
        let materialCost = Number(quotation!.materialCost);

        if (data.laborCost !== undefined) {
            laborCost = Number(data.laborCost);
        }

        if (data.materialCost !== undefined) {
            materialCost = Number(data.materialCost);
        }

        const totalAmount = laborCost + materialCost;

        return this.prisma.quotation.update({
        where: {
            quotationId: id,
        },
        data: {
            ...data,
            totalAmount,
        },
        include: {
            job: true,
        },
        });
    }

    // Delete quotation
    async remove(id: number) {
        await this.findOne(id);

        return this.prisma.quotation.delete({
        where: {
            quotationId: id,
        },
        });
  }
}
