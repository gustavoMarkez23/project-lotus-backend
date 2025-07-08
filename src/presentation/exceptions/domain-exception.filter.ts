import { type ArgumentsHost, Catch, type ExceptionFilter } from '@nestjs/common'
import { type FastifyReply, type FastifyRequest } from 'fastify'
import { createDomainExceptionHandlers } from '@/presentation/exceptions/domain-exception-handlers.factory'
import { InvalidOperationError } from '@/domain/errors/invalid-operation-error'
import { ConflictError } from '@/domain/errors/conflict-error'
import { EntityValidationError } from '@/domain/errors/validation-error'
import { NotFoundError } from '@/domain/errors/not-found-error'

@Catch(NotFoundError, EntityValidationError, ConflictError, InvalidOperationError)
export class DomainExceptionFilter implements ExceptionFilter {
  private readonly handlers = createDomainExceptionHandlers()
  async catch (exception: any, host: ArgumentsHost): Promise<void> {
    const ctx = host.switchToHttp()
    const response = ctx.getResponse<FastifyReply>()
    const request = ctx.getRequest<FastifyRequest>()

    for (const handler of this.handlers) {
      if (handler.canHandle(exception)) {
        await handler.handle(exception, request, response)
        return
      }
    }

    await response.status(500).send({
      statusCode: 500,
      timestamp: new Date().toISOString(),
      path: request.url,
      message: exception.message || 'Internal server error',
      error: 'InternalServerError'
    })
  }
}
