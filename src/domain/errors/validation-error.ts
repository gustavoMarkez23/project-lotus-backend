import { type FieldsErrors } from '@/domain/protocols/module-common/validator-fields'

export class EntityValidationError extends Error {
  constructor (public readonly errors: FieldsErrors) {
    super('Erro de validação da entidade')
    this.name = 'EntityValidationError'
    Object.setPrototypeOf(this, EntityValidationError.prototype)
  }
}
