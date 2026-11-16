import { HttpException, Logger } from '@nestjs/common';
import { IExceptionStrategy } from './exception-strategy.interface';

export class CommonErrorStrategy implements IExceptionStrategy {
  private readonly message: string;
  private readonly stack: string | undefined;
  private readonly statusCode: number;

  constructor(private exception: HttpException) {
    this.message = exception.message;
    this.stack = exception.stack;
    this.statusCode = exception?.getStatus() || 500;
  }

  buildResponse() {
    return this.exception;
  }

  log(prefixMsg: string): void {
    Logger.error(
      ` ${prefixMsg}
        code: ${this.statusCode}
        message: ${this.message},
        stack: ${this.stack}`,
      ``,
    );
  }
}
