import { CompraItemValidatorFactory } from '@/domain/validators/compra-item-validator'
import { Entity } from '../module-common/entity'
import { EntityValidationError } from '@/domain/errors/validation-error'

export interface CompraItemProps {
  id?: number | null
  idProduto: number
  quantidade: number
  valorUnitario: number
}

export class CompraItemEntity extends Entity<CompraItemProps> {
  constructor (protected readonly props: CompraItemProps) {
    super(props)
    CompraItemEntity.validate(props)
  }

  static validate (props: CompraItemProps): void {
    const validator = CompraItemValidatorFactory()
    const isValid = validator.validate(props)
    if (!isValid) {
      const errors = validator.errors!
      throw new EntityValidationError(errors)
    }
  }
}
