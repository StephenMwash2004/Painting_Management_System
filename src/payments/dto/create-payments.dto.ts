import { IsDateString, IsEnum, IsInt, IsNotEmpty, IsNumber, Min } from "class-validator";
import { PaymentMethod } from "../types/paymentMethod.enum.js";
import { PaymentStatus } from "../types/paymentStatus.enum.js";
export class CreatePaymentsDto{
    @IsNumber()
    @Min(0)
    amount: number;

    @IsEnum(PaymentMethod)
    paymentMethod: PaymentMethod;


    @IsDateString()
    paymentDate: Date;

    @IsInt()
    customerId: number;

    @IsEnum(PaymentStatus)
    paymentStatus: PaymentStatus;


    @IsInt()
    quotationId: number;
    
    @IsInt()
    @IsNotEmpty()
    jobId: number;
}