import { EntityValidationError } from '@/domain/errors/validation-error'
import { type ArgumentsHost, Catch, type ExceptionFilter } from '@nestjs/common'
import { type FastifyReply, type FastifyRequest } from 'fastify'

@Catch(EntityValidationError)
export class EntityValidationErrorFilter implements ExceptionFilter {
  async catch (exception: any, host: ArgumentsHost): Promise<void> {
    const ctx = host.switchToHttp()
    const response = ctx.getResponse<FastifyReply>()
    const request = ctx.getRequest<FastifyRequest>()

    await response.status(422).send({
      statusCode: 422,
      timestamp: new Date().toISOString(),
      path: request.url,
      errors: exception.errors,
      message: 'Erro de validação da entidade'
    })
  }
}
