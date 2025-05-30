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
  ativo?: boolean
  grupo?: GrupoEntity
  marca?: MarcaEntity
}
export type ProdutoUpdateProps = Partial<Omit<ProdutoProps, 'id' | 'createdAt' | 'updatedAt' | 'deletedAt' | 'ativo'>>
export class ProdutoEntity extends Entity<ProdutoProps> {
  constructor (protected readonly props: ProdutoProps) {
    super(props)
    ProdutoEntity.validate(props)
    this.props.createdAt = this.props.createdAt ?? new Date()
    this.props.updatedAt = this.props.updatedAt ?? new Date()
    this.props.ativo = this.props.ativo ?? true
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

  private set ativo (value: boolean) {
    this.props.ativo = value
  }

  get ativo (): boolean {
    return this.props.ativo!
  }

  update (fields: ProdutoUpdateProps): void {
    const updatedProps = { ...this.props, ...this.prepareFieldsToUpdate(fields) }
    ProdutoEntity.validate(updatedProps)
    Object.assign(this.props, updatedProps)
    this.setUpdateAt()
  }

  activate (): void {
    ProdutoEntity.validate({ ...this.props, ativo: true, deletedAt: null })
    this.ativo = true
    this.deletedAt = null
    this.setUpdateAt()
  }

  inactive (): void {
    ProdutoEntity.validate({ ...this.props, ativo: false, deletedAt: new Date() })
    this.ativo = false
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
