import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateQuotationsDto } from './dto/create-quaotations.dto.js';
import { UpdateQuotationDto } from './dto/update-quotations.dto.js';

@Injectable()
export class QuaotationsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(data: CreateQuotationsDto) {
    const job = await this.prisma.paintingJob.findUnique({
      where: {
        jobID: data.jobId,
      },
    });

    if (!job) {
      throw new NotFoundException(`Painting Job with ID ${data.jobId} not found`);
    }

    const existingQuotation = await this.prisma.quotation.findUnique({
      where: {
        jobId: data.jobId,
      },
    });

    if (existingQuotation) {
      throw new ConflictException('A quotation already exists for this job');
    }

    const totalAmount = Number(data.laborCost) + Number(data.materialCost);

    return this.prisma.quotation.create({
      data: {
        quotationDate: data.quotationDate ?? new Date(),
        laborCost: Number(data.laborCost),
        materialCost: Number(data.materialCost),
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
    const quotation = await this.findOne(id);

    const laborCost =
      data.laborCost !== undefined ? Number(data.laborCost) : Number(quotation.laborCost);
    const materialCost =
      data.materialCost !== undefined ? Number(data.materialCost) : Number(quotation.materialCost);

    const totalAmount = laborCost + materialCost;

    const { jobId, ...rest } = data as any;

    return this.prisma.quotation.update({
      where: {
        quotationId: id,
      },
      data: {
        ...rest,
        laborCost,
        materialCost,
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
