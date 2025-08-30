import { Injectable } from '@nestjs/common';
import { User } from '@prisma/client';
import { UpdateUserDto } from './dto/update-user.dto';
import { CreateUserDto } from './dto/create-user.dto';
import { UserEntity } from './entities/user.entity';
import { plainToInstance } from 'class-transformer';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class UsersService {
  constructor(private prisma: PrismaService) {}

  async getUsers(): Promise<UserEntity[]> {
    const users = await this.prisma.user.findMany({
      include: { comments: true },
      orderBy: { createdAt: 'asc' },
    });

    return plainToInstance(UserEntity, users);
  }

  async getUser(id: number): Promise<UserEntity> {
    const user = await this.prisma.user.findUniqueOrThrow({
      where: { id },
      include: { comments: true },
    });

    return plainToInstance(UserEntity, user);
  }

  async createUser(dto: CreateUserDto): Promise<UserEntity> {
    const user = await this.prisma.user.create({
      data: { ...dto },
    });

    return plainToInstance(UserEntity, user);
  }

  async updateUser(id: number, dto: UpdateUserDto): Promise<UserEntity> {
    const user = await this.prisma.user.update({
      where: { id },
      data: { ...dto },
    });

    return plainToInstance(UserEntity, user);
  }

  async deleteUser(id: number): Promise<UserEntity> {
    const user = await this.prisma.user.delete({
      where: { id },
    });

    return plainToInstance(UserEntity, user);
  }

  async getUserByEmail(email: string): Promise<UserEntity | null> {
    const user = await this.prisma.user.findUnique({
      where: { email },
    });

    return plainToInstance(UserEntity, user);
  }

  async getUserByEmailRaw(email: string): Promise<User | null> {
    return this.prisma.user.findUnique({ where: { email } });
  }
}
