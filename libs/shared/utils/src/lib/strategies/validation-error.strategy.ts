import { HttpException, Logger } from '@nestjs/common';
import { IExceptionStrategy, TExceptionResponse } from './exception-strategy.interface';

export class ValidationErrorStrategy implements IExceptionStrategy {
  private readonly errors: unknown[];

  constructor(private exception: HttpException) {
    const response = this.exception.getResponse() as TExceptionResponse;
    this.errors = response.errors;
  }

  buildResponse() {
    return this.exception;
  }

  log(prefixMsg: string): void {
    const exception = this.exception;
    Logger.error(
      ` ${prefixMsg}
        statusCode: ${exception.getStatus()}
        message: ${exception.message}
        errors: ${JSON.stringify(this.errors)}
       `,
    );
  }
}
