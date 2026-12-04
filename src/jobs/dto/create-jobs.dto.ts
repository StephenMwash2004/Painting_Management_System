import { IsDateString, IsEnum, IsNotEmpty, IsNumber, IsString } from "class-validator";
import { PaintingType } from "../../../generated/prisma/enums.js";
import { Status } from "../../../generated/prisma/enums.js";
export class CreateJobsDto{
    @IsString()
    @IsNotEmpty()
    propertyAddress: string;

    @IsString()
    @IsNotEmpty()
    propertyType: string;

    @IsEnum(PaintingType)
    paintingType: PaintingType;

    @IsNumber()
    estimatedCost: number;

    @IsNumber()
    cost: number;

    @IsString()
    @IsNotEmpty()
    description: string;

    @IsDateString()
    startDate: Date;

    @IsDateString()
    endDate: Date;

    @IsEnum(Status)
    status: Status;

    @IsNotEmpty()
    customerId: number;
    
}