import { Injectable, NestInterceptor, ExecutionContext, CallHandler } from '@nestjs/common';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

/**
 * Har bir muvaffaqiyatli javobni bir xil "zarf" (envelope) ichiga oladi.
 * Xato holatlarini GlobalExceptionFilter boshqaradi - shu ikkisi birga
 * frontend uchun izchil { success, data } / { success, message } shaklini beradi.
 */
@Injectable()
export class TransformInterceptor<T> implements NestInterceptor<T, { success: true; data: T }> {
  intercept(context: ExecutionContext, next: CallHandler): Observable<{ success: true; data: T }> {
    return next.handle().pipe(map((data) => ({ success: true, data })));
  }
}
