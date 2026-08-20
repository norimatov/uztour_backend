import { UsersService } from './users.service';
import { UpdateProfileDto } from './dto/update-profile.dto';
export declare class UsersController {
    private usersService;
    constructor(usersService: UsersService);
    getProfile(user: any): Promise<import("./entities/user.entity").User>;
    updateProfile(user: any, dto: UpdateProfileDto): Promise<import("./entities/user.entity").User>;
}
