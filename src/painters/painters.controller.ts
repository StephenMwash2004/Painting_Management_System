import { Controller,Get,Post,Put,Delete,Param,Body,ParseIntPipe, UseGuards } from '@nestjs/common';
import { PaintersService } from './painters.service.js';
import { CreatePaintersDto } from './dto/create-painters.dto.js';
import { UpdatePainterDto } from './dto/update-painters.dto.js';
import { Roles } from '../auth/decorators/roles.decorator.js';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { RolesGuard } from '../auth/guards/roles.guard.js';

@Controller('painters')
export class PaintersController {
     constructor(private readonly paintersService:PaintersService){}

        
        @Get()
        findAll(){
            return this.paintersService.findAll();
        }
        @Get(':id')
        findOne(@Param('id', ParseIntPipe) id:number){
            return this.paintersService.findOne(id);
        }
        
        @UseGuards(JwtAuthGuard, RolesGuard)
        @Roles('ADMIN')
        @Post()
        createPainter(@Body() data:CreatePaintersDto){
            return this.paintersService.create(data);
        }
    
        @Put(':id')
        updatePainter(@Param('id', ParseIntPipe) id:number, @Body() data:UpdatePainterDto){
            return this.paintersService.update(id, data);
        }
    
        @Delete(':id')
        removePainter(@Param('id',ParseIntPipe) id:number){
            return this.paintersService.remove(id);
        }
}
