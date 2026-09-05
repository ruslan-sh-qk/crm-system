import { HttpException } from '@nestjs/common';

export type TExceptionResponse = {
  message: string;
  errors: unknown[];
  success: boolean;
};

export interface IExceptionStrategy {
  buildResponse(): HttpException;
  log(prefixMsg: string): void;
}
