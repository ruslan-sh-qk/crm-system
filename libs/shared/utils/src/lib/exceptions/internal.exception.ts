import { HttpException, HttpStatus } from '@nestjs/common';

export class InternalException extends HttpException {
  constructor(error: Error) {
    super(
      {
        message: 'Internal Server Error',
        success: false,
        errors: [error],
      },
      HttpStatus.INTERNAL_SERVER_ERROR,
    );
  }
}
