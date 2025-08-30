import { Request } from 'express';
import { RequestUser } from 'src/auth/types/request-user.type';

export interface RequestWithResource<T = any> extends Request {
  user?: RequestUser;
  resource?: T;
}
