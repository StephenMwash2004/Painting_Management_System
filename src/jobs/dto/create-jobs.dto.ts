import { IsDateString, IsEnum, IsNotEmpty, IsNumber, IsString } from "class-validator";
import { PaintingType } from "../types/paintingType.enum.js";
import { Status } from "../types/Status.enum.js";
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