import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Req,
  UseGuards,
} from '@nestjs/common';
import { UsersService } from './users.service';
import { UpdateUserDto } from './dto/update-user.dto';
import { CreateUserDto } from './dto/create-user.dto';
import { UserEntity } from './entities/user.entity';
import { JwtAuthGuard } from 'src/auth/jwt-auth.guard';
import { Resource } from 'src/common/decorators/resource.decorator';
import { ResourceOwnerGuard } from 'src/common/guards/resource-owner.guard';
import type { RequestWithResource } from 'src/common/types/resource-request.type';
import { User } from '@prisma/client';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get()
  async getUsers(): Promise<UserEntity[]> {
    return this.usersService.getUsers();
  }

  @Get(':id')
  async getUser(@Param('id') id: string): Promise<UserEntity> {
    return this.usersService.getUser(Number(id));
  }

  @Post()
  async createUser(@Body() dto: CreateUserDto): Promise<UserEntity> {
    return this.usersService.createUser(dto);
  }

  @Patch(':id')
  @Resource('user', 'id')
  @UseGuards(JwtAuthGuard, ResourceOwnerGuard)
  async updateUser(
    @Req() req: RequestWithResource<User>,
    @Body() dto: UpdateUserDto,
  ): Promise<UserEntity> {
    const user = req.resource!;
    return this.usersService.updateUser(user.id, dto);
  }

  @Delete(':id')
  @Resource('user', 'id')
  @UseGuards(JwtAuthGuard, ResourceOwnerGuard)
  async deleteUser(@Req() req: RequestWithResource<User>): Promise<UserEntity> {
    const user = req.resource!;
    return this.usersService.deleteUser(user.id);
  }
}
