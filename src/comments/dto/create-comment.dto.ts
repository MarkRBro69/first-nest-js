import { IsString, IsOptional, IsNumber, IsNotEmpty } from 'class-validator';

export class CreateCommentDto {
  @IsString()
  @IsNotEmpty()
  text: string;

  @IsNumber()
  @IsNotEmpty()
  authorId: number;

  @IsOptional()
  @IsNumber()
  parentId?: number;
}
