import { Controller,Get,Post,Put,Delete,Param,Body,ParseIntPipe } from '@nestjs/common';
import { PaintersService } from './painters.service.js';
import { CreatePaintersDto } from './dto/create-painters.dto.js';
import { UpdatePainterDto } from './dto/update-painters.dto.js';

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
