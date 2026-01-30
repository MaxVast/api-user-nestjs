import { Injectable, CanActivate, ExecutionContext } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { ROLES_KEY } from '../decorators/roles.decorator';

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    // 1. Retrieves the required roles from the @Roles() decorator
    const requiredRoles = this.reflector.getAllAndOverride<string[]>(
      ROLES_KEY,
      [context.getHandler(), context.getClass()],
    );

    // 2. If there is no @Roles(), the route is accessible to everyone
    if (!requiredRoles) {
      return true;
    }

    // 3. Retrieves the user from the request (put by JwtStrategy)
    const { user } = context.switchToHttp().getRequest();

    // 4. Checks if user has at least one of the required roles
    return requiredRoles.some((role) => user.roles?.includes(role));
  }
}
