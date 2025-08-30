import {
  Injectable,
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  NotFoundException,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { RESOURCE_KEY } from '../decorators/resource.decorator';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class ResourceOwnerGuard implements CanActivate {
  constructor(
    private readonly reflector: Reflector,
    private readonly prisma: PrismaService,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const metadata = this.reflector.get<{
      resource: string;
      ownerField: string;
    }>(RESOURCE_KEY, context.getHandler());

    if (!metadata) return true;

    const request = context.switchToHttp().getRequest();
    const user = request.user;
    const resourceId = parseInt(request.params.id, 10);

    const prismaResource = (this.prisma as any)[metadata.resource];
    if (!prismaResource)
      throw new NotFoundException(`Resourse ${metadata.resource} not found`);

    const record = await prismaResource.findUnique({
      where: { id: resourceId },
    });
    if (!record)
      throw new NotFoundException(
        `${metadata.resource} with id ${resourceId} not found`,
      );

    if (record[metadata.ownerField] !== user.id) {
      throw new ForbiddenException(
        'You do not have permission for this resourse',
      );
    }

    request.resource = record;

    return true;
  }
}
