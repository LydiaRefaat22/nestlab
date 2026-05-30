import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
  HttpException,
} from '@nestjs/common';
import { Observable, throwError } from 'rxjs';
import { map, catchError } from 'rxjs/operators';

@Injectable()
export class ResponseInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const start = Date.now();

    return next.handle().pipe(
      map((data) => {
        const duration = Date.now() - start;
        return {
          message: 'Success',
          responseCode: context.switchToHttp().getResponse().statusCode,
          timeExecution: new Date().toISOString(),
          duration: `${duration}ms`,
          data,
        };
      }),
      catchError((err) => {
        const duration = Date.now() - start;
        const status = err instanceof HttpException ? err.getStatus() : 500;
        const errorResponse = err instanceof HttpException ? err.getResponse() : err.message;

        return throwError(() => new HttpException(
          {
            error: typeof errorResponse === 'object' ? errorResponse : { message: err.message },
            errorCode: status,
            timeExecution: new Date().toISOString(),
            duration: `${duration}ms`,
            stack: err.stack,
          },
          status,
        ));
      }),
    );
  }
}