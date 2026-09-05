import { HttpException, HttpStatus } from '@nestjs/common';

export class BadRequestException extends HttpException {
  constructor(message: string) {
    super(
      {
        message: message,
        success: false,
      },
      HttpStatus.BAD_REQUEST,
    );
  }
}
