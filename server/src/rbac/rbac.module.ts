import { Global, Module } from '@nestjs/common';
import { PermissionsController } from './permissions.controller';
import { PermissionsGuard } from './permissions.guard';
import { RbacService } from './rbac.service';
import { RolesController } from './roles.controller';
import { UserRolesController } from './user-roles.controller';

@Global()
@Module({
  controllers: [RolesController, PermissionsController, UserRolesController],
  providers: [RbacService, PermissionsGuard],
  exports: [RbacService, PermissionsGuard],
})
export class RbacModule {}
