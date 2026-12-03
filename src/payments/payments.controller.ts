import { Controller,Get,Post,Put,Delete,Param,Body,ParseIntPipe} from '@nestjs/common';
import { PaymentsService } from './payments.service.js';
import { CreatePaymentsDto } from './dto/create-payments.dto.js';
import { UpdatePaymentsDto } from './dto/update-payments.dto.js';

@Controller('payments')
export class PaymentsController {
    constructor(private readonly paymentsService:PaymentsService){}
    
    @Get()
    findAll(){
        return this.paymentsService.findAll();
    }
    @Get(':id')
    findOne(@Param('id', ParseIntPipe) id:number){
        return this.paymentsService.findOne(id);
    }
    @Post()
    createPainter(@Body() data:CreatePaymentsDto){
        return this.paymentsService.create(data);
    }

    @Put(':id')
    updatePainter(@Param('id', ParseIntPipe) id:number, @Body() data:UpdatePaymentsDto){
        return this.paymentsService.update(id, data);
    }

    @Delete(':id')
    removePainter(@Param('id',ParseIntPipe) id:number){
        return this.paymentsService.remove(id);
    }
}
