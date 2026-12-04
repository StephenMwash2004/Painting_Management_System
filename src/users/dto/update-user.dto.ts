import { PartialType } from '@nestjs/mapped-types';
import { CreateUsersDto } from './create-user.dto.js';

export class UpdateUsersDto extends PartialType(CreateUsersDto) {
    email: any;
}