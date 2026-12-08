import { Body, Controller, Post } from "@nestjs/common";
import { AuthService } from "../services/auth.service";
import { LoginDto, RegisterDto } from "../dto/auth.dto";

@Controller('auth')
export class AuthController {
    constructor(private readonly authService: AuthService) {}

    @Post('register')
    async register(@Body()body: RegisterDto): Promise<string>{
        return this.authService.register(body) 
    }

    @Post('login')
    async login(@Body()body: LoginDto): Promise<Record<string, string>>{
        return this.authService.login(body)
    }
}