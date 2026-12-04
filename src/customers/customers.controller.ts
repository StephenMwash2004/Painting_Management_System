import { Controller, Get, Post,Put,Delete,Param,Body, ParseIntPipe, UseGuards } from '@nestjs/common';
import { CustomersService } from './customers.service.js';
import { CreateCustomerDto } from './dto/create-customer.dto.js';
import { UpdateCustomerDto } from './dto/update-customer.dto.js';
import { Roles } from '../auth/decorators/roles.decorator.js';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { RolesGuard } from '../auth/guards/roles.guard.js';

@Controller('customers')
export class CustomersController {
    constructor(private readonly customersService:CustomersService){}

    @UseGuards(JwtAuthGuard, RolesGuard)
    @Roles('ADMIN','CUSTOMER')
    @Get()
    findAll(){
        return this.customersService.findAll();
    }
    @Get(':id')
    findOne(@Param('id', ParseIntPipe) id:number){
        return this.customersService.findOne(id);
    }
    @Post()
    createCustomer(@Body() data:CreateCustomerDto){
        return this.customersService.create(data);
    }

    @Put(':id')
    updateCustomer(@Param('id', ParseIntPipe) id:number, @Body() data:UpdateCustomerDto){
        return this.customersService.update(id, data);
    }

    @Delete(':id')
    removeCustomer(@Param('id',ParseIntPipe) id:number){
        return this.customersService.remove(id);
    }
}
