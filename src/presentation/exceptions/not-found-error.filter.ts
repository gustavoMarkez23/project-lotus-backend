import { NotFoundError } from '@/domain/errors/not-found-error'
import { type ArgumentsHost, Catch, type ExceptionFilter } from '@nestjs/common'
import { type FastifyRequest, type FastifyReply } from 'fastify'

@Catch(NotFoundError)
export class NotFoundErrorFilter implements ExceptionFilter {
  async catch (exception: NotFoundError, host: ArgumentsHost): Promise<void> {
    const ctx = host.switchToHttp()
    const response = ctx.getResponse<FastifyReply>()
    const request = ctx.getRequest<FastifyRequest>()

    await response.status(404).send({
      statusCode: 404,
      timestamp: new Date().toISOString(),
      path: request.url,
      error: 'NotFound',
      message: exception.message
    })
  }
}
