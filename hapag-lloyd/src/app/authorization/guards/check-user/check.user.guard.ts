import { Injectable, CanActivate, ExecutionContext, HttpException, HttpStatus } from '@nestjs/common';
import { UserCredentials } from 'src/libs/types';
import * as bcrypt from 'bcryptjs';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from 'src/database/entities';
import { Repository } from 'typeorm';

@Injectable()
export class CheckUserGuard implements CanActivate {
  constructor(@InjectRepository(User) private readonly userRepository: Repository<User>) {}
  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest();

    const { username, password } = request.body as UserCredentials;

    if (!username || !password) {
      throw new HttpException(
        { success: false, message: 'Fields required: userName & password', status: HttpStatus.BAD_REQUEST },
        HttpStatus.BAD_REQUEST,
      );
    }

    const userExists = await this.userRepository.findOne({ where: { username } });
    if (!userExists) {
      throw new HttpException(
        { success: false, message: `User not found: ${username}`, status: HttpStatus.NOT_FOUND },
        HttpStatus.NOT_FOUND,
      );
    }

    const isCorrectPassword = await this.comparePassword(password, userExists.password);

    if (!isCorrectPassword) {
      throw new HttpException(
        { success: false, status: HttpStatus.BAD_REQUEST, message: `Incorrect password for user: ${username}` },
        HttpStatus.BAD_REQUEST,
      );
    }

    return true;
  }

  private async comparePassword(password: string, hashPassword: string): Promise<boolean> {
    return bcrypt.compare(password, hashPassword);
  }
}
