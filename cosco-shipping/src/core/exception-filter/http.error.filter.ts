import { ArgumentsHost, Catch, ExceptionFilter, HttpException, HttpStatus } from '@nestjs/common';
import helpers from 'src/core/helpers';

@Catch(HttpException)
export class HttpErrorFilter implements ExceptionFilter {
  catch(exception: any, host: ArgumentsHost) {
    console.error(exception);

    const ctx = host.switchToHttp();
    const response = ctx.getResponse();
    const request = ctx.getRequest();

    const status = exception instanceof HttpException ? exception.getStatus() : HttpStatus.INTERNAL_SERVER_ERROR;

    const json = this.prepareJSON(exception, status, request);

    response.status(status).json(json);
  }

  private prepareJSON(exception: unknown, status: number, request: any) {
    const exceptionMessage = exception instanceof Error ? exception.message : '';
    const exceptionType = exception instanceof Error ? exception.name : '';
    const exceptionStack = exception instanceof Error ? exception.stack : '';
    const exceptionToString = exception.toString();
    const date = new Date().toLocaleString();
    let requestBody = `${JSON.stringify(request.body)}`;
    if (requestBody.length > 2000) {
      requestBody = 'requestBodyTooLong';
    }

    return {
      exceptionType: helpers.stripTags(exceptionType),
      exceptionMessage: helpers.stripTags(exceptionMessage),
      exceptionStack: helpers.stripTags(exceptionStack),
      exceptionToString: helpers.stripTags(exceptionToString),
      statusCode: status,
      date,
      requestUrl: request.originalUrl,
      requestBody: helpers.stripTags(requestBody),
    };
  }
}
