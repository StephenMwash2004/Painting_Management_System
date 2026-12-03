import { IsInt, IsNotEmpty, IsString, Min } from "class-validator"

export class CreatePaintersDto{
    @IsString()
    @IsNotEmpty()
    fullName:string

    @IsString()
    @IsNotEmpty()
    phone: string;

    @IsString()
    @IsNotEmpty()
    specialization: string;

    @IsInt()
    @Min(0)
    experienceYears: number;

    @IsInt()
    @Min(1)
    userId: number;
}