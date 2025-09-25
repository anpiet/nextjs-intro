import { Body, Controller, Get } from '@nestjs/common';
import { AuthService } from './prividers/auth.service';

@Controller('auth')
export class AuthController {
    constructor(private readonly authService: AuthService) { }


    public getAuth() {
        return true
    }
}
