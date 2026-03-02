import { HttpException, HttpStatus } from '@nestjs/common';

export class BaseController {
  protected async handleRequest(promise: Promise<any>) {
    try {
      return await promise;
    } catch (error) {
      throw new HttpException(error.message || 'Internal Server Error', HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
}
