import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateCustomerDto } from './dto/create-customer.dto.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { UpdateCustomerDto } from './dto/update-customer.dto.js';

@Injectable()
export class CustomersService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll() {
    return this.prisma.customer.findMany();
  }

  async findOne(customerId: number) {
    const existingCustomer = await this.prisma.customer.findUnique({
      where: { customerId },
    });
    if (!existingCustomer) {
      throw new NotFoundException('The customer does not exist');
    }
    return existingCustomer;
  }

  async create(data: CreateCustomerDto) {
    const existingCustomer = await this.prisma.customer.findFirst({
      where: { fullName: data.fullName },
    });
    if (existingCustomer) {
      throw new ConflictException('The customer already exists');
    }
    return this.prisma.customer.create({
      data: {
        fullName: data.fullName,
        phone: data.phone,
        address: data.address,
        userId: Number(data.userId),
      },
    });
  }

  async update(customerId: number, data: UpdateCustomerDto) {
    const existingCustomer = await this.prisma.customer.findUnique({
      where: { customerId },
    });
    if (!existingCustomer) {
      throw new NotFoundException('The customer does not exist');
    }
    return this.prisma.customer.update({
      where: { customerId },
      data,
    });
  }

  async remove(customerId: number) {
    const existingCustomer = await this.prisma.customer.findUnique({
      where: { customerId },
    });
    if (!existingCustomer) {
      throw new NotFoundException('The customer does not exist');
    }
    return this.prisma.customer.delete({
      where: { customerId },
    });
  }
}
