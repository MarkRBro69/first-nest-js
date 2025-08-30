import { Exclude } from 'class-transformer';

export class UserEntity {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  createdAt: Date;

  @Exclude()
  password: string;
}
