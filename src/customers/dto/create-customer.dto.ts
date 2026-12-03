import { IsNotEmpty, IsString } from "class-validator"

export class CreateCustomerDto{
    @IsString()
    @IsNotEmpty()
    fullName: string;

    @IsString()
    @IsNotEmpty()
    phone: string;

    @IsString()
    @IsNotEmpty()
    address: string;

    @IsNotEmpty()
    userId: number;
}