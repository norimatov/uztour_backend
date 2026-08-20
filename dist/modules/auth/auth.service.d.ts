import { Repository } from 'typeorm';
import { JwtService } from '@nestjs/jwt';
import { User } from '@app/modules/users/entities/user.entity';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import { Language, UserRole } from '@app/common/enums';
export declare class AuthService {
    private usersRepo;
    private jwtService;
    constructor(usersRepo: Repository<User>, jwtService: JwtService);
    register(dto: RegisterDto): Promise<{
        accessToken: string;
        user: {
            id: string;
            email: string;
            fullName: string;
            role: UserRole;
            preferredLanguage: Language;
            avatarUrl: string;
        };
    }>;
    login(dto: LoginDto): Promise<{
        accessToken: string;
        user: {
            id: string;
            email: string;
            fullName: string;
            role: UserRole;
            preferredLanguage: Language;
            avatarUrl: string;
        };
    }>;
    private buildAuthResponse;
}
