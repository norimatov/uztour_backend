import { AuthService } from './auth.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
export declare class AuthController {
    private authService;
    constructor(authService: AuthService);
    register(dto: RegisterDto): Promise<{
        accessToken: string;
        user: {
            id: string;
            email: string;
            fullName: string;
            role: import("../../common/enums").UserRole;
            preferredLanguage: import("../../common/enums").Language;
            avatarUrl: string;
        };
    }>;
    login(dto: LoginDto): Promise<{
        accessToken: string;
        user: {
            id: string;
            email: string;
            fullName: string;
            role: import("../../common/enums").UserRole;
            preferredLanguage: import("../../common/enums").Language;
            avatarUrl: string;
        };
    }>;
    me(user: any): any;
}
