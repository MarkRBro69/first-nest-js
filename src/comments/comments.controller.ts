import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Patch,
  Delete,
  UseGuards,
  Req,
} from '@nestjs/common';
import { CommentsService } from './comments.service';
import { Comment } from '@prisma/client';
import { CreateCommentDto } from './dto/create-comment.dto';
import { UpdateCommentDto } from './dto/update-comment.dto';
import { JwtAuthGuard } from 'src/auth/jwt-auth.guard';
import { Resource } from 'src/common/decorators/resource.decorator';
import { ResourceOwnerGuard } from 'src/common/guards/resource-owner.guard';
import type { RequestWithResource } from 'src/common/types/resource-request.type';

@Controller('comments')
export class CommentsController {
  constructor(private readonly commentsService: CommentsService) {}

  @Get()
  async getComments(): Promise<Comment[]> {
    return this.commentsService.getComments();
  }

  @Get(':id')
  async getComment(@Param('id') id: string): Promise<Comment> {
    return this.commentsService.getComment(Number(id));
  }

  @UseGuards(JwtAuthGuard)
  @Post()
  async createComment(@Body() dto: CreateCommentDto): Promise<Comment> {
    return this.commentsService.createComment(dto);
  }

  @Patch(':id')
  @Resource('comment', 'authorId')
  @UseGuards(JwtAuthGuard, ResourceOwnerGuard)
  async updateComment(
    @Req() req: RequestWithResource<Comment>,
    @Body() dto: UpdateCommentDto,
  ): Promise<Comment> {
    const comment = req.resource!;
    return this.commentsService.updateComment(comment.id, dto);
  }

  @Delete(':id')
  @Resource('comment', 'authorId')
  @UseGuards(JwtAuthGuard, ResourceOwnerGuard)
  async deleteComment(
    @Req() req: RequestWithResource<Comment>,
  ): Promise<Comment> {
    const comment = req.resource!;
    return this.commentsService.deleteComment(comment.id);
  }
}
