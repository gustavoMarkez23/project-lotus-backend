import { Entity } from '@/domain/entities/module-common/entity'
import { InvalidOperationError } from '@/domain/errors/invalid-operation-error'
import { EntityValidationError } from '@/domain/errors/validation-error'
import { EntradaEstoqueDomainEvent } from '@/domain/events/entrada-estoque.domain-event'
import { EstoqueValidatorFactory } from '@/domain/validators/estoque.validator'

export type EstoqueProps = {
  id?: number | null
  idProduto: number
  idLocalEstoque: number
  quantidade: number
  active?: boolean
  createdAt?: Date
  updatedAt?: Date
  deletedAt?: Date | null
}

export class EstoqueEntity extends Entity<EstoqueProps> {
  constructor (protected readonly props: EstoqueProps) {
    super(props)
    EstoqueEntity.validate(props)
    this.props.active = this.props.active ?? true
    this.props.createdAt = this.props.createdAt ?? new Date()
    this.props.updatedAt = this.props.updatedAt ?? new Date()
  }

  private setUpdateAt (): void {
    this.props.updatedAt = new Date()
  }

  entrada (quantidade: number): void {
    if (quantidade <= 0) { throw new InvalidOperationError('Quantidade de entrada deve ser maior que zero') }

    this.props.quantidade += quantidade
    this.addDomainEvent(new EntradaEstoqueDomainEvent(this.idProduto, this.idLocalEstoque, quantidade))
    this.setUpdateAt()
  }

  saida (quantidade: number): void {
    if (quantidade <= 0) { throw new InvalidOperationError('Quantidade de saída deve ser maior que zero') }

    if (this.props.quantidade < quantidade) { throw new InvalidOperationError('Estoque insuficiente para realizar a saída') }

    this.props.quantidade -= quantidade

    this.setUpdateAt()
  }

  ajustar (quantidade: number): void {
    if (quantidade < 0) { throw new InvalidOperationError('Ajuste não pode resultar em saldo negativo') }

    this.props.quantidade = quantidade
    this.setUpdateAt()
  }

  activate (): void {
    this.setUpdateAt()
    EstoqueEntity.validate({ ...this.props, active: true, deletedAt: null })
    this.active = true
    this.deletedAt = null
  }

  inactivate (): void {
    this.setUpdateAt()
    EstoqueEntity.validate({ ...this.props, active: false, deletedAt: new Date() })
    this.active = false
    this.deletedAt = new Date()
  }

  get id (): number | null {
    return this.props.id ?? null
  }

  get idProduto (): number {
    return this.props.idProduto
  }

  get idLocalEstoque (): number {
    return this.props.idLocalEstoque
  }

  get quantidade (): number {
    return this.props.quantidade
  }

  get active (): boolean {
    return this.props.active!
  }

  private set active (value: boolean) {
    this.props.active = value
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

  static validate (props: EstoqueProps): void {
    const validator = EstoqueValidatorFactory()
    const isValid = validator.validate(props)
    if (!isValid) {
      const errors = validator.errors!
      throw new EntityValidationError(errors)
    }
  }
}
