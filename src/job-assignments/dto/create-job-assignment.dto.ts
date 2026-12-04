import {
  IsDateString,
  IsEnum,
  IsInt,
  IsOptional,
} from 'class-validator';
import { Type } from 'class-transformer';
import { AssignmentStatus } from '../../../generated/prisma/enums.js';

export class CreateJobAssignmentDto {

  @IsInt()
  @Type(() => Number)
  jobId: number;


  @IsInt()
  @Type(() => Number)
  painterId: number;


  @IsOptional()
  @IsDateString()
  assignedDate?: Date;


  @IsOptional()
  @IsEnum(AssignmentStatus)
  assignmentStatus?: AssignmentStatus;
}