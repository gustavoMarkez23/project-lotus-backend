import { type DomainExceptionHandler } from '@/presentation/exceptions/domain-exception-handler.interface'
import { ConflictErrorHandler } from '@/presentation/exceptions/handlers/conflict-error.handler'
import { EntityValidationErrorHandler } from '@/presentation/exceptions/handlers/entity-validation-error.handler'
import { InvalidOperationErrorHandler } from '@/presentation/exceptions/handlers/invalid-operation-error.handler'
import { NotFoundErrorHandler } from '@/presentation/exceptions/handlers/not-found-error.handler'

export const createDomainExceptionHandlers = (): DomainExceptionHandler[] => [
  new NotFoundErrorHandler(),
  new EntityValidationErrorHandler(),
  new ConflictErrorHandler(),
  new InvalidOperationErrorHandler()
]
