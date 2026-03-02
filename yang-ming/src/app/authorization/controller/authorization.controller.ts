import { Controller, Body, Post, UseGuards } from '@nestjs/common';
import { AuthorizationService } from '../service/authorization.service';
import { Public } from '../../../core/decorators/public/public.decorator';
import { CheckUserGuard } from '../guards/check-user/check.user.guard';
import { AppToken, BaseResponse, UserCredentials } from '../../../libs/types';
import { BaseController } from 'src/core/http/base.controller';

@Controller('user')
export class AuthController extends BaseController {
  constructor(private readonly userService: AuthorizationService) {
    super();
  }

  @Public()
  @Post('auth')
  @UseGuards(CheckUserGuard)
  async auth(@Body() body: UserCredentials): Promise<BaseResponse<AppToken>> {
    const token = await this.handleRequest(this.userService.getAppToken(body.username));
    return { data: token };
  }
}
