import { Controller,Post,Body } from '@nestjs/common';
import { AuthService } from './auth.service.js';
import { RegisterDto } from './dto/create-user.dto.js';


@Controller('auth')
export class AuthController {
    constructor(private readonly authService:AuthService){}

    @Post('signUp')
    signUp(@Body() data:RegisterDto){
        return this.authService.register(data)
    }

    @Post('signIn')
    signIn(@Body() data:RegisterDto){
        return this.authService.loginIn(data)
    }
}
