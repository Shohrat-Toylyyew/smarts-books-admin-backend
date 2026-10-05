import { ArgumentsHost, Catch, HttpException } from '@nestjs/common';
import { BaseExceptionFilter } from '@nestjs/core';

interface ErrorWithStatusCode {
  status?: unknown;
  statusCode?: unknown;
  message?: unknown;
}

@Catch()
export class FastifyPluginErrorFilter extends BaseExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    if (
      !(exception instanceof HttpException) &&
      this.hasHttpStatusCode(exception)
    ) {
      const code =
        (exception as ErrorWithStatusCode).status ??
        (exception as ErrorWithStatusCode).statusCode;
      const status = Number(code);
      // Structural type: `fastify` itself is not a direct dependency.
      const response = host.switchToHttp().getResponse<{
        code: (statusCode: number) => { send: (body: unknown) => void };
      }>();
      response.code(status).send({
        statusCode: status,
        message:
          typeof (exception as ErrorWithStatusCode).message === 'string'
            ? (exception as ErrorWithStatusCode).message
            : 'Error'
      });
      return;
    }

    super.catch(exception, host);
  }

  private hasHttpStatusCode(exception: unknown): boolean {
    if (typeof exception !== 'object' || exception === null) {
      return false;
    }

    const { status, statusCode } = exception as ErrorWithStatusCode;
    return [status, statusCode].some(
      (code) => typeof code === 'number' && code >= 400
    );
  }
}
