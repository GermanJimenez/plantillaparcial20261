import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from '@nestjs/common';
import { Request } from 'express';
import { AuthService } from './auth.service';

@Injectable()
export class ApiKeyGuard implements CanActivate {
    constructor(private readonly authService: AuthService) {}

    canActivate(ctx: ExecutionContext): boolean {
        const req = ctx.switchToHttp().getRequest<Request>();
        const rawKey = req.headers['x-api-key'];
        const key = Array.isArray(rawKey) ? rawKey[0] : rawKey;

        if (typeof key !== 'string' || !this.authService.isValidKey(key)) {
            throw new UnauthorizedException('Acceso denegado');
        }
        return true;
    }
}