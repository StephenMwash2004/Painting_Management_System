import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreatePaymentsDto } from './dto/create-payments.dto.js';
import { UpdatePaymentsDto } from './dto/update-payments.dto.js';
import { PaymentStatus } from '../generated/prisma/enums.js';

@Injectable()
export class PaymentsService {
    constructor(private readonly prisma:PrismaService){}
    async findAll(){
        const payment=await this.prisma.payment.findMany();
        return payment;
    }
    async findOne(paymentId:number){
        const payment=await this.prisma.payment.findUnique({
            where:{paymentId}
        });
        return payment;
    }

    async create(data: CreatePaymentsDto) {
        const existingCustomer = await this.prisma.customer.findUnique({
            where: {
                customerId: data.customerId
            }
        });

        if (!existingCustomer) {
            throw new NotFoundException('Customer not found');
        }

        const quotation = await this.prisma.quotation.findUnique({
            where: {
                quotationId: data.quotationId
            }
        });

        if (!quotation) {
            throw new NotFoundException('Quotation not found');
        }

        return this.prisma.payment.create({
            data: {
                amount: data.amount,
                paymentMethod: data.paymentMethod,
                paymentDate: new Date(),
                paymentStatus: data.paymentStatus ?? PaymentStatus.PENDING,
                jobId: data.jobId
            }
        });
    }
    async update(paymentId:number, data:UpdatePaymentsDto){
        const existingPayment= await this.prisma.payment.findUnique({
            where:{paymentId,}
        });
        if(!existingPayment){
            throw new NotFoundException('User not found');
        }
        return this.prisma.payment.update({
            where:{paymentId},
            data:{
                data,
            }
        })
    }

    async remove(paymentId:number){
        const existingUser= await this.prisma.payment.findUnique({
            where:{paymentId,}
        });
        if(!existingUser){
            throw new NotFoundException('User not found');
        }
        return this.prisma.payment.delete({
            where:{paymentId}
        })
    }
}
