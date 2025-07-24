import { type GrupoEntity } from '@/domain/entities/module-estoque/grupo.entity'
import { type MarcaEntity } from '@/domain/entities/module-estoque/marca.entity'
import { EntityValidationError } from '@/domain/errors/validation-error'
import { ProdutoValidatorFactory } from '@/domain/validators/produto.validator'
import { Entity } from '@/domain/entities/module-common/entity'

export type ProdutoProps = {
  id?: number | null
  descricao: string
  valorVendaVista: number
  valorVendaPrazo: number
  codigoBarra: string
  valorCusto: number
  margemLucro: number
  idGrupo: number
  idMarca: number
  idUnidadeMedida: string
  createdAt?: Date
  updatedAt?: Date
  deletedAt?: Date | null
  active?: boolean
  grupo?: GrupoEntity
  marca?: MarcaEntity
}
export type ProdutoUpdateProps = Partial<Omit<ProdutoProps, 'id' | 'createdAt' | 'updatedAt' | 'deletedAt' | 'active'>>
export class ProdutoEntity extends Entity<ProdutoProps> {
  constructor (protected readonly props: ProdutoProps) {
    super(props)
    ProdutoEntity.validate(props)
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

  get valorVendaVista (): number {
    return this.props.valorVendaVista
  }

  get valorVendaPrazo (): number {
    return this.props.valorVendaPrazo
  }

  get codigoBarra (): string {
    return this.props.codigoBarra
  }

  get valorCusto (): number {
    return this.props.valorCusto
  }

  get margemLucro (): number {
    return this.props.margemLucro
  }

  get idGrupo (): number {
    return this.props.idGrupo
  }

  get idMarca (): number {
    return this.props.idMarca
  }

  get idUnidadeMedida (): string {
    return this.props.idUnidadeMedida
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

  update (fields: ProdutoUpdateProps): void {
    const updatedProps = { ...this.props, ...this.prepareFieldsToUpdate(fields) }
    ProdutoEntity.validate(updatedProps)
    Object.assign(this.props, updatedProps)
    this.setUpdateAt()
  }

  activate (): void {
    ProdutoEntity.validate({ ...this.props, active: true, deletedAt: null })
    this.active = true
    this.deletedAt = null
    this.setUpdateAt()
  }

  inactivate (): void {
    ProdutoEntity.validate({ ...this.props, active: false, deletedAt: new Date() })
    this.active = false
    this.deletedAt = new Date()
    this.setUpdateAt()
  }

  private setUpdateAt (): void {
    this.props.updatedAt = new Date()
  }

  static validate (props: ProdutoProps): void {
    const validator = ProdutoValidatorFactory()
    const isValid = validator.validate(props)
    if (!isValid) {
      const errors = validator.errors!
      throw new EntityValidationError(errors)
    }
  }
}
