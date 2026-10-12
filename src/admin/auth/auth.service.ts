import {
  ForbiddenException,
  Injectable,
  UnauthorizedException
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { SignInDto } from './dto/sign-in.dto.js';
import { compare } from 'bcryptjs';
import { Auth } from './entities/auth.entity.js';
import { PrismaService } from '../../prisma/prisma.service.js';

const JWT_EXPIRES_IN = '1d';

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwtService: JwtService
  ) {}

  async signIn(dto: SignInDto) {
    const username = dto.username.trim();

    const adminUser = await this.prisma.adminUser.findUnique({
      where: { username }
    });

    if (!adminUser || !(await compare(dto.password, adminUser.password))) {
      throw new UnauthorizedException('Invalid username or password');
    }

    if (!adminUser.status) {
      throw new ForbiddenException('Admin user is blocked');
    }

    return new Auth({
      token: await this.jwtService.signAsync(
        { sub: adminUser.id, username: adminUser.username, type: 'admin' },
        { expiresIn: JWT_EXPIRES_IN }
      )
    });
  }
}
