import {
  ExceptionFilter,
  Catch,
  ArgumentsHost,
  HttpStatus,
} from '@nestjs/common';
import { Prisma } from '@prisma/client';

@Catch(Prisma.PrismaClientKnownRequestError)
export class PrismaClientExceptionFilter implements ExceptionFilter {
  catch(exception: Prisma.PrismaClientKnownRequestError, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse();

    let status = HttpStatus.INTERNAL_SERVER_ERROR;
    let message = exception.message;

    if (exception.code === 'P2025') {
      status = HttpStatus.NOT_FOUND;
      message = 'Resource not found';
    }

    if (exception.code === 'P2003') {
      status = HttpStatus.BAD_REQUEST;
      message = 'Foreign key constraint violated';
    }

    if (exception.code === 'P2002') {
      status = HttpStatus.BAD_REQUEST;
      message = 'Unique constraint failed';
    }

    response.status(status).json({
      statusCode: status,
      message,
    });
  }
}
