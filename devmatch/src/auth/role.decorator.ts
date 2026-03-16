import { SetMetadata } from '@nestjs/common';
import { Role } from 'src/schema/User.schema';

export const Roles = (...roles: Role[]) => SetMetadata('roles', roles);