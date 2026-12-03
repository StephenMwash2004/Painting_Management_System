import { PartialType } from '@nestjs/mapped-types';
import { CreateMaterialsDto } from './create-materials.dto.js';

export class UpdateMaterialDto extends PartialType(CreateMaterialsDto) {}