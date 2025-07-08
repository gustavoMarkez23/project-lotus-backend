import { type FastifyRequest, type FastifyReply } from 'fastify'
import { type DomainExceptionHandler } from '@/presentation/exceptions/domain-exception-handler.interface'
import { InvalidOperationError } from '@/domain/errors/invalid-operation-error'

export class InvalidOperationErrorHandler implements DomainExceptionHandler {
  canHandle (exception: any): boolean {
    return exception instanceof InvalidOperationError
  }

  async handle (exception: any, request: FastifyRequest, response: FastifyReply): Promise<void> {
    await response.status(400).send({
      statusCode: 400,
      timestamp: new Date().toISOString(),
      path: request.url,
      error: 'InvalidOperation',
      message: exception.message
    })
  }
}
