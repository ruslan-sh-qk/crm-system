import {
  CallHandler,
  ExecutionContext,
  HttpException,
  HttpStatus,
  Injectable,
  Logger,
  NestInterceptor,
} from '@nestjs/common';
import { catchError, Observable, throwError } from 'rxjs';

@Injectable()
export class ErrorInterceptor implements NestInterceptor {
  private readonly logger = new Logger(ErrorInterceptor.name);

  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const exceptionRequest = context.switchToHttp().getRequest();

    return next.handle().pipe(
      catchError((err) => {
        const statusCode =
          err instanceof HttpException ? err.getStatus() : HttpStatus.INTERNAL_SERVER_ERROR;

        this.logger.error(
          `[ExceptionInterceptor] ${exceptionRequest.method} ${exceptionRequest.url} 
           code: ${statusCode}
           message: ${err.message} 
           stack: ${err.stack}`,
        );

        return throwError(
          () =>
            new HttpException(
              {
                statusCode,
                success: false,
                error: err instanceof Error ? err.message : 'Internal server error',
              },
              statusCode,
            ),
        );
      }),
    );
  }
}
