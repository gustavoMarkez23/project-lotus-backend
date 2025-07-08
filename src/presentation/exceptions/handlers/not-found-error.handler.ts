import { NotFoundError } from '@/domain/errors/not-found-error'
import { type FastifyRequest, type FastifyReply } from 'fastify'
import { type DomainExceptionHandler } from '@/presentation/exceptions/domain-exception-handler.interface'

export class NotFoundErrorHandler implements DomainExceptionHandler {
  canHandle (exception: any): boolean {
    return exception instanceof NotFoundError
  }

  async handle (exception: any, request: FastifyRequest, response: FastifyReply): Promise<void> {
    await response.status(404).send({
      statusCode: 404,
      timestamp: new Date().toISOString(),
      path: request.url,
      error: 'NotFound',
      message: exception.message
    })
  }
}
