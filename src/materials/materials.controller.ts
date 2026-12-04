import { Controller, Get, Post, Put, Delete, Param, Body, ParseIntPipe, UseGuards} from '@nestjs/common';
import { MaterialsService } from './materials.service.js';
import { CreateMaterialsDto } from './dto/create-materials.dto.js';
import { UpdateMaterialDto } from './dto/update-materials.dto.js';
import { Roles } from '../auth/decorators/roles.decorator.js';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { RolesGuard } from '../auth/guards/roles.guard.js';

@Controller('materials')
export class MaterialsController {
    constructor(private readonly materialsService:MaterialsService){}
    @Get()
    findAll(){
        return this. materialsService.findAll();
    }
    @Get(':id')
    findOne(@Param('id', ParseIntPipe) id:number){
        return this. materialsService.findOne(id);
    }
    @UseGuards(JwtAuthGuard, RolesGuard)
    @Roles('ADMIN')
    @Post()
    createQuotations(@Body() data:CreateMaterialsDto){
        return this. materialsService.create(data);
    }

    @Put(':id')
    updateQuotations(@Param('id', ParseIntPipe) id:number, @Body() data:UpdateMaterialDto){
        return this. materialsService.update(id, data);
    }

    @Delete(':id')
    removeQuotations(@Param('id',ParseIntPipe) id:number){
        return this. materialsService.remove(id);
    }
}
