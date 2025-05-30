import { EntityValidationError } from '@/domain/errors/validation-error'
import { UnidadeMedidaValidatorFactory } from '@/domain/validators/unidade-medida.validator'
import { Entity } from '@/domain/entities/module-common/entity'

export type UnidadeMedidaProps = {
  id: string | null
  description: string
  createdAt?: Date
  updatedAt?: Date
  deletedAt?: Date | null
  active?: boolean
}
export type UnidadeMedidaUpdateProps = Partial<Omit<UnidadeMedidaProps, 'createdAt' | 'updatedAt' | 'deletedAt' | 'active'>>

export class UnidadeMedidaEntity extends Entity<UnidadeMedidaProps> {
  constructor (protected readonly props: UnidadeMedidaProps) {
    super(props)
    UnidadeMedidaEntity.validate(props)
    this.props.createdAt = this.props.createdAt ?? new Date()
    this.props.updatedAt = this.props.updatedAt ?? new Date()
    this.props.active = this.props.active ?? true
  }

  update (fields: UnidadeMedidaUpdateProps): void {
    const updatedProps = { ...this.props, ...this.prepareFieldsToUpdate(fields) }
    UnidadeMedidaEntity.validate(updatedProps)
    Object.assign(this.props, updatedProps)
    this.setUpdateAt()
  }

  activate (): void {
    UnidadeMedidaEntity.validate({ ...this.props, active: true, deletedAt: null })
    this.active = true
    this.deletedAt = null
  }

  inactive (): void {
    UnidadeMedidaEntity.validate({ ...this.props, active: false, deletedAt: new Date() })
    this.active = false
    this.deletedAt = new Date()
  }

  private setUpdateAt (): void {
    this.props.updatedAt = new Date()
  }

  get id (): string | null {
    return this.props.id ?? null
  }

  get description (): string {
    return this.props.description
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

  private set active (value: boolean) {
    this.props.active = value
  }

  get active (): boolean {
    return this.props.active!
  }

  static validate (props: UnidadeMedidaProps): void {
    const validator = UnidadeMedidaValidatorFactory()
    const isValid = validator.validate(props)
    if (!isValid) {
      const errors = validator.errors!
      throw new EntityValidationError(errors)
    }
  }
}
