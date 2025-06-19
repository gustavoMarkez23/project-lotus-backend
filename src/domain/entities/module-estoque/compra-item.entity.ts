import { CompraItemValidatorFactory } from '@/domain/validators/compra-item-validator'
import { Entity } from '@/domain/entities/module-common/entity'
import { EntityValidationError } from '@/domain/errors/validation-error'
import { InvalidOperationError } from '@/domain/errors/invalid-operation-error'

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

  update (quantidade: number, valorUnitario: number): void {
    this.quantidade = quantidade
    this.valorUnitario = valorUnitario
  }

  get id (): number | null {
    return this.props.id ?? null
  }

  get idProduto (): number {
    return this.props.idProduto
  }

  private set quantidade (value: number) {
    if (value <= 0) { throw new InvalidOperationError('Quantidade deve ser maior que zero') }
    this.props.quantidade = value
  }

  get quantidade (): number {
    return this.props.quantidade
  }

  private set valorUnitario (value: number) {
    if (value <= 0) { throw new InvalidOperationError('Valor deve ser maior que zero') }
    this.props.valorUnitario = value
  }

  get valorUnitario (): number {
    return this.props.valorUnitario
  }

  get valorTotal (): number {
    return this.props.quantidade * this.props.valorUnitario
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
