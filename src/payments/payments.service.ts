import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreatePaymentsDto } from './dto/create-payments.dto.js';
import { UpdatePaymentsDto } from './dto/update-payments.dto.js';
import { PaymentStatus } from '../generated/prisma/enums.js';

@Injectable()
export class PaymentsService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll() {
    return this.prisma.payment.findMany({
      include: {
        job: true,
      },
      orderBy: {
        paymentDate: 'desc',
      },
    });
  }

  async findOne(paymentId: number) {
    const payment = await this.prisma.payment.findUnique({
      where: { paymentId },
      include: {
        job: true,
      },
    });
    if (!payment) {
      throw new NotFoundException('Payment not found');
    }
    return payment;
  }

  async create(data: CreatePaymentsDto) {
    // 1. Verify the Painting Job exists
    const existingJob = await this.prisma.paintingJob.findUnique({
      where: {
        jobID: data.jobId,
      },
    });

    if (!existingJob) {
      throw new NotFoundException(`Painting Job with ID ${data.jobId} not found`);
    }

    // 2. Verify Customer if customerId was sent in the payload
    if (data.customerId) {
      const existingCustomer = await this.prisma.customer.findUnique({
        where: {
          customerId: data.customerId,
        },
      });

      if (!existingCustomer) {
        throw new NotFoundException('Customer not found');
      }
    }

    // 3. Verify Quotation only if quotationId was explicitly sent
    if (data.quotationId) {
      const quotation = await this.prisma.quotation.findUnique({
        where: {
          quotationId: data.quotationId,
        },
      });

      if (!quotation) {
        throw new NotFoundException('Quotation not found');
      }
    }

    return this.prisma.payment.create({
      data: {
        amount: data.amount,
        paymentMethod: data.paymentMethod,
        paymentDate: new Date(),
        paymentStatus: data.paymentStatus ?? PaymentStatus.PENDING,
        jobId: data.jobId,
      },
    });
  }

  async update(paymentId: number, data: UpdatePaymentsDto) {
    const existingPayment = await this.prisma.payment.findUnique({
      where: { paymentId },
    });
    if (!existingPayment) {
      throw new NotFoundException('Payment not found');
    }
    return this.prisma.payment.update({
      where: { paymentId },
      data,
    });
  }

  async remove(paymentId: number) {
    const existingPayment = await this.prisma.payment.findUnique({
      where: { paymentId },
    });
    if (!existingPayment) {
      throw new NotFoundException('Payment not found');
    }
    return this.prisma.payment.delete({
      where: { paymentId },
    });
  }
}
