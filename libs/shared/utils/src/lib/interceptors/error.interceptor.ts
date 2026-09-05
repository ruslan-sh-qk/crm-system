import {
  CallHandler,
  ExecutionContext,
  HttpException,
  Injectable,
  NestInterceptor,
} from '@nestjs/common';
import { catchError, Observable, throwError } from 'rxjs';
import { ValidationException } from '../exceptions/index';
import {
  CommonErrorStrategy,
  IExceptionStrategy,
  ValidationErrorStrategy,
} from '../strategies/index';

@Injectable()
export class ErrorInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const exceptionRequest = context.switchToHttp().getRequest();

    return next.handle().pipe(
      catchError((err) => {
        const exceptionStrategy = this.strategy(err);

        exceptionStrategy.log(
          `[ExceptionInterceptor] ${exceptionRequest.method} ${exceptionRequest.url}`,
        );

        return throwError(() => exceptionStrategy.buildResponse());
      }),
    );
  }

  private strategy(error: HttpException): IExceptionStrategy {
    if (error instanceof ValidationException) {
      return new ValidationErrorStrategy(error);
    }
    return new CommonErrorStrategy(error);
  }
}
