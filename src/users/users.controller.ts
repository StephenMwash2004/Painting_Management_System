import { Controller, Get,Post,Put,Delete,Param,Body,ParseIntPipe} from '@nestjs/common';
import { UsersService } from './users.service.js';
import { CreateUsersDto } from './dto/create-user.dto.js';
import { UpdateUsersDto } from './dto/update-user.dto.js';

@Controller('users')
export class UsersController {
    constructor(private usersService:UsersService){}
    @Get()
    findAll(){
        return this.usersService.findAll();
    }
    @Get(':id')
    findOne(@Param('id', ParseIntPipe) id:number){
        return this.usersService.findOne(id);
    }
    @Post()
    createPainter(@Body() data:CreateUsersDto){
        return this.usersService.create(data);
    }

    @Put(':id')
    updatePainter(@Param('id', ParseIntPipe) id:number, @Body() data:UpdateUsersDto){
        return this.usersService.update(id, data);
    }

    @Delete(':id')
    removePainter(@Param('id',ParseIntPipe) id:number){
        return this.usersService.remove(id);
}
}
