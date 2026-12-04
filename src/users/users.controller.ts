import { Controller, Get,Post,Patch,Delete,Param,Body,ParseIntPipe, UseGuards} from '@nestjs/common';
import { UsersService } from './users.service.js';
import { CreateUsersDto } from './dto/create-user.dto.js';
import { UpdateUsersDto } from './dto/update-user.dto.js';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { RolesGuard } from '../auth/guards/roles.guard.js';
import { Roles } from '../auth/decorators/roles.decorator.js';

@Controller('users')
export class UsersController {
    constructor(private usersService:UsersService){}

    @UseGuards(JwtAuthGuard, RolesGuard)
    @Roles('ADMIN')
    @Get()
    findAll(){
        return this.usersService.findAll();
    }
    @UseGuards(JwtAuthGuard, RolesGuard)
    @Roles('ADMIN')
    @Get(':id')
    findOne(@Param('id', ParseIntPipe) id:number){
        return this.usersService.findOne(id);
    }
    @Post()
    createPainter(@Body() data:CreateUsersDto){
        return this.usersService.create(data);
    }

    @UseGuards(JwtAuthGuard, RolesGuard)
    @Roles('ADMIN')
    @Patch(':id')
    updatePainter(@Param('id', ParseIntPipe) id:number, @Body() data:UpdateUsersDto){
        return this.usersService.update(id, data);
    }

    @UseGuards(JwtAuthGuard, RolesGuard)
    @Roles('ADMIN')
    @Delete(':id')
    @Delete(':id')
    removePainter(@Param('id',ParseIntPipe) id:number){
        return this.usersService.remove(id);
}
}
