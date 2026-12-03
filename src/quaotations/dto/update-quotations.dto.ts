import { PartialType } from '@nestjs/mapped-types';
import { CreateQuotationsDto } from './create-quaotations.dto.js';

export class UpdateQuotationDto extends PartialType(CreateQuotationsDto) {}