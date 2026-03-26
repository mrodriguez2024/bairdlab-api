import {
  Controller, Post, Body, Res, UnauthorizedException, HttpCode,
} from '@nestjs/common';
import type { Response } from 'express';
import { ValidateUserUseCase } from '../../application/use-cases/auth/validate-user.use-case';

@Controller('auth')
export class AuthController {
  constructor(private validateUser: ValidateUserUseCase) {}

  @Post('login')
  @HttpCode(200)
  async login(
  @Body() body: { username: string; password: string },
    @Res({ passthrough: true }) response: Response,
  ) {
    const user = await this.validateUser.execute(body.username, body.password);
    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }

    response.cookie('baird_session', JSON.stringify(user.id), {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 24 * 60 * 60 * 1000,
    });

    return user;
  }

  @Post('logout')
  @HttpCode(200)
  async logout(@Res({ passthrough: true }) response: Response) {
    response.clearCookie('baird_session');
    return { success: true };
  }
}
