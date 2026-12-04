import { IsDateString, IsEnum, IsInt, IsNotEmpty, IsNumber, Min } from "class-validator";
import {PaymentMethod} from "../../generated/prisma/enums.js"
import { PaymentStatus } from "../../generated/prisma/enums.js";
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