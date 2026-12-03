import { Controller,Get,Post,Body,Param,ParseIntPipe,Put,Delete } from '@nestjs/common';
import { QuaotationsService } from './quaotations.service.js';
import { CreateQuotationsDto } from './dto/create-quaotations.dto.js';
import { UpdateQuotationDto } from './dto/update-quotations.dto.js';

@Controller('quaotations')
export class QuaotationsController {
    constructor(private readonly quaotationsService:QuaotationsService){}
    @Get()
    findAll(){
        return this.quaotationsService.findAll();
    }
    @Get(':id')
    findOne(@Param('id', ParseIntPipe) id:number){
        return this.quaotationsService.findOne(id);
    }
    @Post()
    createQuotations(@Body() data:CreateQuotationsDto){
        return this.quaotationsService.create(data);
    }

    @Put(':id')
    updateQuotations(@Param('id', ParseIntPipe) id:number, @Body() data:UpdateQuotationDto){
        return this.quaotationsService.update(id, data);
    }

    @Delete(':id')
    removeQuotations(@Param('id',ParseIntPipe) id:number){
        return this.quaotationsService.remove(id);
    }
}
