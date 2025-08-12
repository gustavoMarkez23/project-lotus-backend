import { CompraItemValidatorFactory } from '@/domain/validators/compra-item-validator'
import { Entity } from '@/domain/entities/module-common/entity'
import { EntityValidationError } from '@/domain/errors/validation-error'
import { InvalidOperationError } from '@/domain/errors/invalid-operation-error'

export type CompraItemProps = {
  id?: number | null
  idProduto: number
  quantidade: number
  valorUnitario: number
  createdAt?: Date
  updatedAt?: Date
  deletedAt?: Date | null
}

export class CompraItemEntity extends Entity<CompraItemProps> {
  constructor (protected readonly props: CompraItemProps) {
    super(props)
    this.props.createdAt = this.props.createdAt ?? new Date()
    this.props.updatedAt = this.props.updatedAt ?? new Date()
    CompraItemEntity.validate(props)
  }

  update (quantidade: number, valorUnitario: number): this {
    this.quantidade = quantidade
    this.valorUnitario = valorUnitario
    this.setUpdateAt()
    return this
  }

  delete (): this {
    this.setUpdateAt()
    this.deletedAt = new Date()
    return this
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

  get createdAt (): Date {
    return this.props.createdAt!
  }

  get updatedAt (): Date {
    return this.props.updatedAt!
  }

  private set deletedAt (value: Date | null) {
    this.props.deletedAt = value
  }

  get deletedAt (): Date | null {
    return this.props.deletedAt ?? null
  }

  private setUpdateAt (): void {
    this.props.updatedAt = new Date()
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
