import { Injectable, ConflictException, UnauthorizedException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { JwtService } from '@nestjs/jwt';
import { User } from '@app/modules/users/entities/user.entity';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import { Language, UserRole } from '@app/common/enums';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(User) private usersRepo: Repository<User>,
    private jwtService: JwtService,
  ) {}

  async register(dto: RegisterDto) {
    const existing = await this.usersRepo.findOne({ where: { email: dto.email } });
    if (existing) {
      throw new ConflictException('Bu email allaqachon roʻyxatdan oʻtgan');
    }

    const user = this.usersRepo.create({
      email: dto.email,
      password: dto.password, // @BeforeInsert hook hashlaydi
      fullName: dto.fullName,
      preferredLanguage: dto.preferredLanguage || Language.EN,
      countryOfOrigin: dto.countryOfOrigin,
      role: UserRole.TOURIST,
    });
    const saved = await this.usersRepo.save(user);
    return this.buildAuthResponse(saved);
  }

  async login(dto: LoginDto) {
    const user = await this.usersRepo
      .createQueryBuilder('user')
      .addSelect('user.password')
      .where('user.email = :email', { email: dto.email })
      .getOne();

    if (!user || !(await user.validatePassword(dto.password))) {
      throw new UnauthorizedException('Email yoki parol notoʻgʻri');
    }
    if (!user.isActive) {
      throw new UnauthorizedException('Hisobingiz bloklangan');
    }

    return this.buildAuthResponse(user);
  }

  private buildAuthResponse(user: User) {
    const payload = { sub: user.id, email: user.email, role: user.role };
    const accessToken = this.jwtService.sign(payload);
    return {
      accessToken,
      user: {
        id: user.id,
        email: user.email,
        fullName: user.fullName,
        role: user.role,
        preferredLanguage: user.preferredLanguage,
        avatarUrl: user.avatarUrl,
      },
    };
  }
}
