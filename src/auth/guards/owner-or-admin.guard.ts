import {
  Injectable,
  CanActivate,
  ExecutionContext,
  ForbiddenException,
} from '@nestjs/common';

@Injectable()
export class OwnerOrAdminGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest();
    const user = request.user; // User connected (with JWT)
    const resourceId = request.params.id; // ID ressource

    // If the user is an admin, they can do everything.
    if (user.roles?.includes('admin')) {
      return true;
    }

    // Otherwise, check that the user is modifying their own data.
    if (user.id === resourceId) {
      return true;
    }

    // Neither owner nor admin → refused
    throw new ForbiddenException(
      'Vous ne pouvez modifier que vos propres données',
    );
  }
}
