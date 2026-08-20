import { ConfigService } from '@nestjs/config';
import { Repository } from 'typeorm';
import { User } from '@app/modules/users/entities/user.entity';
export interface JwtPayload {
    sub: string;
    email: string;
    role: string;
}
declare const JwtStrategy_base: new (...args: any[]) => any;
export declare class JwtStrategy extends JwtStrategy_base {
    private usersRepo;
    constructor(configService: ConfigService, usersRepo: Repository<User>);
    validate(payload: JwtPayload): Promise<{
        id: string;
        email: string;
        role: import("../../../common/enums").UserRole;
        fullName: string;
    }>;
}
export {};
