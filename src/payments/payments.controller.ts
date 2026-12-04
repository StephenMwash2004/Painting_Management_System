import { Controller,Get,Post,Put,Delete,Param,Body,ParseIntPipe, UseGuards} from '@nestjs/common';
import { PaymentsService } from './payments.service.js';
import { CreatePaymentsDto } from './dto/create-payments.dto.js';
import { UpdatePaymentsDto } from './dto/update-payments.dto.js';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { RolesGuard } from '../auth/guards/roles.guard.js';
import { Roles } from '../auth/decorators/roles.decorator.js';

@Controller('payments')
export class PaymentsController {
    constructor(private readonly paymentsService:PaymentsService){}
    
    @UseGuards(JwtAuthGuard, RolesGuard)
    @Roles('CUSTOMER')
    @Get()
    findAll(){
        return this.paymentsService.findAll();
    }
    @Get(':id')
    findOne(@Param('id', ParseIntPipe) id:number){
        return this.paymentsService.findOne(id);
    }
    @UseGuards(JwtAuthGuard, RolesGuard)
    @Roles('CUSTOMER')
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
