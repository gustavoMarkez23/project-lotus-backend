import { Entity } from '@/domain/entities/module-common/entity'
import { EntityValidationError } from '@/domain/errors/validation-error'
import { NaturezaOperacaoValidatorFactory } from '@/domain/validators/natureza-operacao.validator'

export type NaturezaOperacaoProps = {
  id?: number | null
  descricao: string
  cfop: string
  createdAt?: Date
  updatedAt?: Date
  deletedAt?: Date | null
  active?: boolean
}
export type NaturezaOperacaoUpdateProps = Partial<Omit<NaturezaOperacaoProps, 'id' | 'createdAt' | 'updatedAt' | 'deletedAt' | 'active'>>
export class NaturezaOperacaoEntity extends Entity<NaturezaOperacaoProps> {
  constructor (protected readonly props: NaturezaOperacaoProps) {
    super(props)
    NaturezaOperacaoEntity.validate(props)
    this.props.createdAt = this.props.createdAt ?? new Date()
    this.props.updatedAt = this.props.updatedAt ?? new Date()
    this.props.active = this.props.active ?? true
  }

  get id (): number | null {
    return this.props.id ?? null
  }

  get descricao (): string {
    return this.props.descricao
  }

  get cfop (): string {
    return this.props.cfop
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

  update (fields: NaturezaOperacaoUpdateProps): void {
    const updatedProps = { ...this.props, ...this.prepareFieldsToUpdate(fields) }
    NaturezaOperacaoEntity.validate(updatedProps)
    Object.assign(this.props, updatedProps)
    this.setUpdateAt()
  }

  activate (): void {
    NaturezaOperacaoEntity.validate({ ...this.props, active: true, deletedAt: null })
    this.active = true
    this.deletedAt = null
    this.setUpdateAt()
  }

  inactivate (): void {
    NaturezaOperacaoEntity.validate({ ...this.props, active: false, deletedAt: new Date() })
    this.active = false
    this.deletedAt = new Date()
    this.setUpdateAt()
  }

  private setUpdateAt (): void {
    this.props.updatedAt = new Date()
  }

  static validate (props: NaturezaOperacaoProps): void {
    const validator = NaturezaOperacaoValidatorFactory()
    const isValid = validator.validate(props)
    if (!isValid) {
      const errors = validator.errors!
      throw new EntityValidationError(errors)
    }
  }
}
