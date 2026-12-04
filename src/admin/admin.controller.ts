import { Controller, Get, Post, Put, Delete, Param, Body, ParseIntPipe, UseGuards} from '@nestjs/common';
import { AdminService } from './admin.service.js';
import { CreateAdminDto } from './dto/create-admin.dto.js';
import { UpdateAdminDto } from './dto/update-admin.dto.js';
import { RolesGuard } from '../auth/guards/roles.guard.js';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { Roles } from '../auth/decorators/roles.decorator.js';

@Controller('admin')
export class AdminController {
    constructor(private readonly adminService:AdminService){}
    
    @UseGuards(JwtAuthGuard, RolesGuard)
    @Roles('ADMIN')
    @Get()
    findAll(){
        return this.adminService.findAll();
    }
    @Get(':id')
    findOne(@Param('id', ParseIntPipe) id:number){
        return this.adminService.findOne(id);
    }
    @Post()
    createCustomer(@Body() data:CreateAdminDto){
        return this.adminService.create(data);
    }

    @Put(':id')
    updateCustomer(@Param('id', ParseIntPipe) id:number, @Body() data:UpdateAdminDto){
        return this.adminService.update(id, data);
    }

    @Delete(':id')
    removeCustomer(@Param('id',ParseIntPipe) id:number){
        return this.adminService.remove(id);
    }
}
