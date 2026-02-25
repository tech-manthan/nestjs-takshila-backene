import { Body, Controller, Post, Res } from '@nestjs/common';
import { RegisterDto } from './dto/register.dto';
import { AuthService } from './auth.service';
import { JwtService } from '@nestjs/jwt';
import { AccesssTokenPayload } from './types/access-token.payload';
import { LoginDto } from './dto/login.dto';
import type { Response } from 'express';
import { ConfigService } from '@nestjs/config';
import { RefreshTokenPayload } from './types/refresh-token.payload';

@Controller('auth')
export class AuthController {
  constructor(
    private readonly authService: AuthService,
    private jwtService: JwtService,
    private configService: ConfigService,
  ) {}

  @Post('/register')
  async register(@Body() body: RegisterDto) {
    const user = await this.authService.register(body);

    return {
      message: 'User Registered Successfully',
      id: user.id,
    };
  }

  @Post('login')
  async login(
    @Body() body: LoginDto,
    @Res({ passthrough: true }) res: Response,
  ) {
    const user = await this.authService.login(body);

    const accessTokenPayload: AccesssTokenPayload = {
      sub: String(user.id),
      email: user.email,
      role: user.role,
    };
    const refreshTokenPayload: RefreshTokenPayload = {
      sub: String(user.id),
    };

    const accessToken = this.jwtService.sign(accessTokenPayload, {
      algorithm: 'HS256',
      expiresIn: '10m',
      secret: this.configService.get<string>('jwtSecret'),
    });

    const refreshToken = this.jwtService.sign(refreshTokenPayload, {
      algorithm: 'HS256',
      expiresIn: '7d',
      secret: this.configService.get<string>('refreshTokenSecret'),
    });

    res.cookie('accessToken', accessToken, {
      maxAge: 10 * 60 * 1000,
      httpOnly: true,
      sameSite: 'lax',
      secure: false,
    });

    res.cookie('refreshToken', refreshToken, {
      maxAge: 7 * 24 * 60 * 60 * 1000,
      httpOnly: true,
      sameSite: 'lax',
      secure: false,
    });

    // return res.status(200).json({
    //   message: 'User Logged in Successfully',
    //   user,
    // });

    return {
      message: 'User Logged in Successfully',
      user,
    };
  }
}
