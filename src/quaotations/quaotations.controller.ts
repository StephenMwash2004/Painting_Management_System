import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  ParseIntPipe,
  Put,
  Patch,
  Delete,
  UseGuards,
} from '@nestjs/common';
import { QuaotationsService } from './quaotations.service.js';
import { CreateQuotationsDto } from './dto/create-quaotations.dto.js';
import { UpdateQuotationDto } from './dto/update-quotations.dto.js';
import { Roles } from '../auth/decorators/roles.decorator.js';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { RolesGuard } from '../auth/guards/roles.guard.js';

@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('quotations')
export class QuaotationsController {
  constructor(private readonly quaotationsService: QuaotationsService) {}

  @Roles('ADMIN', 'CUSTOMER')
  @Get()
  findAll() {
    return this.quaotationsService.findAll();
  }

  @Roles('ADMIN', 'CUSTOMER')
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.quaotationsService.findOne(id);
  }

  @Roles('ADMIN')
  @Post()
  createQuotations(@Body() data: CreateQuotationsDto) {
    return this.quaotationsService.create(data);
  }

  @Roles('ADMIN')
  @Put(':id')
  updateQuotations(
    @Param('id', ParseIntPipe) id: number,
    @Body() data: UpdateQuotationDto,
  ) {
    return this.quaotationsService.update(id, data);
  }

  @Roles('ADMIN')
  @Patch(':id')
  patchQuotations(
    @Param('id', ParseIntPipe) id: number,
    @Body() data: UpdateQuotationDto,
  ) {
    return this.quaotationsService.update(id, data);
  }

  @Roles('ADMIN')
  @Delete(':id')
  removeQuotations(@Param('id', ParseIntPipe) id: number) {
    return this.quaotationsService.remove(id);
  }
}
