import { PartialType } from '@nestjs/mapped-types';
import { CreateJobsDto } from './create-jobs.dto.js';

export class UpdateJobsDto extends PartialType(CreateJobsDto) {}