import { IsDateString, IsInt, IsNotEmpty, IsNumber, Min } from "class-validator";

export class CreateQuotationsDto{
    @IsDateString()
    quotationDate: Date;

    @IsNumber()
    @Min(0)
    laborCost: number;

    @IsNumber()
    @Min(0)
    materialCost: number;

    @IsNumber()
    @Min(0)
    totalAmount: number;

    @IsInt()
    @IsNotEmpty()
    jobId: number;
}