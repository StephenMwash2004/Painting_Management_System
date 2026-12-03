import { IsNotEmpty, IsNumber, IsString } from "class-validator";

export class CreateMaterialsDto{
    @IsString()
    @IsNotEmpty()
    materialName: string;

    @IsString()
    @IsNotEmpty()
    brand: string;

    @IsNumber()
    quantity: number;

    @IsNumber()
    unitPrice: number;

    @IsString()
    @IsNotEmpty()
    unit: string;
}