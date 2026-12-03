import { IsNotEmpty, IsString } from "class-validator"

export class CreateAdminDto{
    @IsString()
    @IsNotEmpty()
    fullName:string

    @IsString()
    @IsNotEmpty()
    phone:string

    @IsNotEmpty()
    userId: number;
}