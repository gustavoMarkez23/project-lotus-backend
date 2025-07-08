import { type FastifyRequest, type FastifyReply } from 'fastify'
import { type DomainExceptionHandler } from '@/presentation/exceptions/domain-exception-handler.interface'
import { ConflictError } from '@/domain/errors/conflict-error'

export class ConflictErrorHandler implements DomainExceptionHandler {
  canHandle (exception: any): boolean {
    return exception instanceof ConflictError
  }

  async handle (exception: any, request: FastifyRequest, response: FastifyReply): Promise<void> {
    await response.status(409).send({
      statusCode: 409,
      timestamp: new Date().toISOString(),
      path: request.url,
      error: 'Conflict',
      message: exception.message
    })
  }
}
