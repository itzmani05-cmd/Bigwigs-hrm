import type { Request, Response } from 'express';
import type { User } from '../../generated/prisma/client';
import { AuthService } from './auth.service';
import { ForgotPasswordDto } from './dto/forgot-password.dto';
import { LoginDto } from './dto/login.dto';
import { RegisterDto } from './dto/register.dto';
import { ResetPasswordDto } from './dto/reset-password.dto';
export declare class AuthController {
    private readonly authService;
    constructor(authService: AuthService);
    register(dto: RegisterDto, req: Request, res: Response): Promise<{
        user: import("./auth.service").SafeUser;
    }>;
    login(dto: LoginDto, req: Request, res: Response): Promise<{
        user: import("./auth.service").SafeUser;
    }>;
    logout(req: Request, res: Response): Promise<{
        message: string;
    }>;
    me(user: User): Promise<import("./auth.service").CurrentUserProfile>;
    forgotPassword(dto: ForgotPasswordDto): Promise<{
        message: string;
    }>;
    resetPassword(dto: ResetPasswordDto): Promise<{
        message: string;
    }>;
    private setAuthCookie;
}
