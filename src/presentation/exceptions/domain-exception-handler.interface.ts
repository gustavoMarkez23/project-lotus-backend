import { type FastifyReply, type FastifyRequest } from 'fastify'

export interface DomainExceptionHandler {
  canHandle(exception: any): boolean
  handle(exception: any, request: FastifyRequest, response: FastifyReply): Promise<void>
}
