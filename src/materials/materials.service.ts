import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateMaterialsDto } from './dto/create-materials.dto.js';
import { UpdateMaterialDto } from './dto/update-materials.dto.js';

@Injectable()
export class MaterialsService {
  constructor(private readonly prisma: PrismaService) {}

  // Create Material
    async create(data: CreateMaterialsDto) {
        const existingMaterial = await this.prisma.material.findFirst({
        where: {
            materialName: data.materialName,
            brand: data.brand,
        },
        });

        if (existingMaterial) {
        throw new ConflictException(
            'Material with the same name and brand already exists',
        );
        }

        return this.prisma.material.create({
        data: {
            materialName: data.materialName,
            brand: data.brand,
            quantity: data.quantity,
            unitPrice: data.unitPrice,
            unit: data.unit,
        },
        });
    }

    // Get all materials
    async findAll() {
        return this.prisma.material.findMany({
        include: {
            jobMaterials: {
            include: {
                job: true,
            },
            },
        },
        orderBy: {
            materialID: 'asc',
        },
        });
    }

    // Get one material
    async findOne(id: number) {
        const material = await this.prisma.material.findUnique({
        where: {
            materialID: id,
        },
        include: {
            jobMaterials: {
            include: {
                job: true,
            },
            },
        },
        });

        if (!material) {
        throw new NotFoundException(
            `Material with ID ${id} not found`,
        );
        }

        return material;
    }

    // Update material
    async update(id: number, data: UpdateMaterialDto) {
        await this.findOne(id);

        if (data.materialName && data.brand) {
        const existingMaterial = await this.prisma.material.findFirst({
            where: {
            materialName: data.materialName,
            brand: data.brand,
            NOT: {
                materialID: id,
            },
            },
        });

        if (existingMaterial) {
            throw new ConflictException(
            'Another material with the same name and brand already exists',
            );
        }
        }

        return this.prisma.material.update({
        where: {
            materialID: id,
        },
        data,
        });
    }

    // Delete material
    async remove(id: number) {
        await this.findOne(id);

        return this.prisma.material.delete({
        where: {
            materialID: id,
        },
        });
    }
}

