import { NestInterceptor, ExecutionContext, CallHandler } from '@nestjs/common';
import { Observable } from 'rxjs';
export declare class TransformInterceptor<T> implements NestInterceptor<T, {
    success: true;
    data: T;
}> {
    intercept(context: ExecutionContext, next: CallHandler): Observable<{
        success: true;
        data: T;
    }>;
}
