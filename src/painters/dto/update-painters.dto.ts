import { PartialType } from '@nestjs/mapped-types';
import { CreatePaintersDto } from './create-painters.dto.js';

export class UpdatePainterDto extends PartialType(CreatePaintersDto) {}