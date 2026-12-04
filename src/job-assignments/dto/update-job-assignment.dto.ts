import {
  IsEnum,
  IsInt,
  IsOptional,
} from 'class-validator';
import { Type } from 'class-transformer';
import { AssignmentStatus } from '../../../generated/prisma/enums.js';

export class UpdateJobAssignmentDto {

  @IsOptional()
  @IsInt()
  @Type(() => Number)
  jobId?: number;


  @IsOptional()
  @IsInt()
  @Type(() => Number)
  painterId?: number;


  @IsOptional()
  @IsEnum(AssignmentStatus)
  assignmentStatus?: AssignmentStatus;
}