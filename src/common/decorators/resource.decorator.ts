import { SetMetadata } from '@nestjs/common';

export const RESOURCE_KEY = 'resource';

export const Resource = (resource: string, ownerField: string) =>
  SetMetadata(RESOURCE_KEY, { resource, ownerField });
