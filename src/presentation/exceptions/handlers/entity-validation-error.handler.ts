import { type FastifyReply, type FastifyRequest } from 'fastify'
import { type DomainExceptionHandler } from '@/presentation/exceptions/domain-exception-handler.interface'
import { EntityValidationError } from '@/domain/errors/validation-error'

export class EntityValidationErrorHandler implements DomainExceptionHandler {
  canHandle (exception: any): boolean {
    return exception instanceof EntityValidationError
  }

  async handle (exception: any, request: FastifyRequest, response: FastifyReply): Promise<void> {
    await response.status(422).send({
      statusCode: 422,
      timestamp: new Date().toISOString(),
      path: request.url,
      errors: exception.errors,
      message: 'Erro de validação da entidade'
    })
  }
}
