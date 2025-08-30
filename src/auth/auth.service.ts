import {
  BadRequestException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { RegisterDto } from './dto/register.dto';
import * as bcrypt from 'bcrypt';
import { UsersService } from 'src/users/users.service';
import { CreateUserDto } from 'src/users/dto/create-user.dto';
import { LoginDto } from './dto/login.dto';
import { JwtService } from '@nestjs/jwt';
import { AuthTokensDto } from './dto/auth-tokens.dto';
import { UserEntity } from 'src/users/entities/user.entity';
import { RefreshTokenDto } from './dto/refresh-token.dto';
import { JwtPayload } from './types/jwt-payload.type';

@Injectable()
export class AuthService {
  constructor(
    private readonly usersService: UsersService,
    private readonly jwtService: JwtService,
  ) {}

  async register(dto: RegisterDto): Promise<UserEntity> {
    if (dto.password !== dto.passwordConfirm)
      throw new BadRequestException('Passwords do not match');

    const createUserDto: CreateUserDto = {
      firstName: dto.firstName,
      lastName: dto.lastName,
      email: dto.email,
      password: await bcrypt.hash(dto.password, 10),
    };

    return this.usersService.createUser(createUserDto);
  }

  async login(dto: LoginDto): Promise<AuthTokensDto> {
    const user = await this.usersService.getUserByEmailRaw(dto.email);
    if (!user) throw new UnauthorizedException('Invalid credentials');

    const isPasswordValid = await bcrypt.compare(dto.password, user.password);
    if (!isPasswordValid)
      throw new UnauthorizedException('Invalid credentials');

    return this.generateTokens({ sub: user.id, email: user.email });
  }

  async refresh(refreshToken: RefreshTokenDto): Promise<AuthTokensDto> {
    try {
      const jwtPayload: JwtPayload = this.jwtService.verify(refreshToken.token);
      return this.generateTokens(jwtPayload);
    } catch {
      throw new UnauthorizedException('Invalid refresh token');
    }
  }

  private generateTokens(jwtPayload: JwtPayload): AuthTokensDto {
    const accessToken = this.jwtService.sign(jwtPayload, { expiresIn: '15m' });
    const refreshToken = this.jwtService.sign(jwtPayload, { expiresIn: '7d' });

    return { accessToken, refreshToken };
  }
}
