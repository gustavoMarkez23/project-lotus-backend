import { Entity } from '@/domain/entities/module-common/entity'
import { EntityValidationError } from '@/domain/errors/validation-error'
import { EnderecoValidatorFactory } from '@/domain/validators/endereco.validator'

export type EnderecoProps = {
  id?: number | null
  logradouro: string
  numero: string
  bairro: string
  cidade: string
  uf: string
  cep: string
  complemento?: string | null
  isPrincipal?: boolean
  active?: boolean
  createdAt?: Date
  updatedAt?: Date
  deletedAt?: Date | null
}
export type EnderecoUpdateProps = Partial<Omit<EnderecoProps, 'id' | 'createdAt' | 'updatedAt' | 'deletedAt' | 'active'>>

export class EnderecoEntity extends Entity<EnderecoProps> {
  constructor (protected readonly props: EnderecoProps) {
    super(props)
    this.props.isPrincipal = this.props.isPrincipal ?? false
    this.props.active = this.props.active ?? true
    this.props.createdAt = this.props.createdAt ?? new Date()
    this.props.updatedAt = this.props.updatedAt ?? new Date()
    EnderecoEntity.validate(props)
  }

  update (fields: EnderecoUpdateProps): void {
    const updatedProps = { ...this.props, ...this.prepareFieldsToUpdate(fields) }
    EnderecoEntity.validate(updatedProps)
    Object.assign(this.props, updatedProps)
    this.setUpdateAt()
  }

  activate (): void {
    this.setUpdateAt()
    EnderecoEntity.validate({ ...this.props, active: true, deletedAt: null })
    this.active = true
    this.deletedAt = null
  }

  inactivate (): void {
    this.setUpdateAt()
    EnderecoEntity.validate({ ...this.props, active: false, deletedAt: new Date() })
    this.active = false
    this.deletedAt = new Date()
  }

  private setUpdateAt (): void {
    this.props.updatedAt = new Date()
  }

  get id (): number | null {
    return this.props.id ?? null
  }

  get logradouro (): string {
    return this.props.logradouro
  }

  get numero (): string {
    return this.props.numero
  }

  get bairro (): string {
    return this.props.bairro
  }

  get cidade (): string {
    return this.props.cidade
  }

  get uf (): string {
    return this.props.uf
  }

  get cep (): string {
    return this.props.cep
  }

  get complemento (): string | null {
    return this.props.complemento ?? null
  }

  get isPrincipal (): boolean {
    return this.props.isPrincipal!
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

  static validate (props: EnderecoProps): void {
    const validator = EnderecoValidatorFactory()
    const isValid = validator.validate(props)
    if (!isValid) {
      const errors = validator.errors!
      throw new EntityValidationError(errors)
    }
  }
}
