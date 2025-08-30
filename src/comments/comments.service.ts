import { Injectable } from '@nestjs/common';
import { Comment } from '@prisma/client';
import { CreateCommentDto } from './dto/create-comment.dto';
import { UpdateCommentDto } from './dto/update-comment.dto';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class CommentsService {
  constructor(private readonly prisma: PrismaService) {}

  async getComments(): Promise<Comment[]> {
    return this.prisma.comment.findMany({
      include: { replies: true },
      orderBy: { createdAt: 'asc' },
    });
  }

  async getComment(id: number): Promise<Comment> {
    return this.prisma.comment.findUniqueOrThrow({
      where: { id },
      include: { replies: true },
    });
  }

  async createComment(dto: CreateCommentDto): Promise<Comment> {
    return this.prisma.comment.create({
      data: { ...dto },
    });
  }

  async updateComment(id: number, dto: UpdateCommentDto): Promise<Comment> {
    return this.prisma.comment.update({
      where: { id },
      data: { ...dto },
    });
  }

  async deleteComment(id: number): Promise<Comment> {
    return this.prisma.comment.delete({
      where: { id },
    });
  }
}
