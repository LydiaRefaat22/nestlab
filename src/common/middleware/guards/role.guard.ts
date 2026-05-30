import { CanActivate, ExecutionContext, Injectable, ForbiddenException } from '@nestjs/common';
import { Reflector } from '@nestjs/core';

export const ROLES_KEY = 'roles';

@Injectable()
export class RoleGuard implements CanActivate {
  constructor(private reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const requiredRoles = this.reflector.get<string[]>(ROLES_KEY, context.getHandler());

    // No roles required => allow
    if (!requiredRoles) return true;

    const request = context.switchToHttp().getRequest();
    const userRole = request.headers['role'];

    if (!requiredRoles.includes(userRole)) {
      throw new ForbiddenException(`Required role: ${requiredRoles.join(', ')}`);
    }

    return true;
  }
}