import { CompraValidatorFactory } from '@/domain/validators/compra-validator'
import { Entity } from '@/domain/entities/module-common/entity'
import { CompraItemEntity } from '@/domain/entities/module-estoque/compra-item.entity'
import { EntityValidationError } from '@/domain/errors/validation-error'
import { SituacaoCompra } from '@/domain/enums/situacao-compra.enum'
import { type MetodoPagamento } from '@/domain/enums/metodo-pagamento.enum'
import { NotFoundError } from '@/domain/errors/not-found-error'
import { InvalidOperationError } from '@/domain/errors/invalid-operation-error'

export type CompraProps = {
  id?: number | null

  idNaturezaOperacao: number

  dataCompra: Date
  situacao?: SituacaoCompra
  metodoPagamento: MetodoPagamento

  // valorProdutos: number
  valorDesconto?: number | null
  valorFrete?: number | null
  valorOutrasDespesas?: number | null
  motivoCancelamento?: string | null
  // valorTotal: number

  itens?: CompraItemEntity[]

  createdAt?: Date
  updatedAt?: Date
  deletedAt?: Date | null
  active?: boolean
}

export type CompraUpdateProps = Partial<Omit<CompraProps, 'id' | 'createdAt' | 'updatedAt' | 'deletedAt' | 'active' | 'itens' | 'motivoCancelamento' | 'situacao'>>
export class CompraEntity extends Entity<CompraProps> {
  constructor (protected readonly props: CompraProps) {
    super(props)
    this.props.situacao = this.props.situacao ?? SituacaoCompra.ORCAMENTO
    this.props.valorDesconto = this.props.valorDesconto ?? 0
    this.props.valorFrete = this.props.valorFrete ?? 0
    this.props.valorOutrasDespesas = this.props.valorOutrasDespesas ?? 0
    this.props.itens = this.props.itens ?? []
    this.props.createdAt = this.props.createdAt ?? new Date()
    this.props.updatedAt = this.props.updatedAt ?? new Date()
    this.props.active = this.props.active ?? true
    this.props.motivoCancelamento = this.props.motivoCancelamento ?? null
    CompraEntity.validate(props)
  }

  update (fields: CompraUpdateProps): void {
    this.#ensureIsOrcamento()
    const updatedProps = { ...this.props, ...this.prepareFieldsToUpdate(fields) }
    CompraEntity.validate(updatedProps)
    Object.assign(this.props, updatedProps)
    this.setUpdateAt()
  }

  addItem (idProduto: number, quantidade: number, valorUnitario: number): this {
    this.#ensureIsOrcamento()
    const existinsItens = this.itens.find(item => item.idProduto === idProduto)
    if (!existinsItens) {
      const item = new CompraItemEntity({ idProduto, quantidade, valorUnitario })
      this.props.itens?.push(item)
    } else { existinsItens.update(existinsItens.quantidade + quantidade, valorUnitario) }

    return this
  }

  removeItem (idProduto): this {
    this.#ensureIsOrcamento()
    this.props.itens = this.itens.filter(item => item.idProduto !== idProduto)
    return this
  }

  updateItem (idProduto: number, quantidade: number, valorUnitario: number): this {
    const item = this.itens.find(item => item.idProduto === idProduto)
    if (!item) throw new NotFoundError(`Item with idProduto ${idProduto} not found`)

    item.update(quantidade, valorUnitario)
    return this
  }

  finalizar (): void {
    if (this.props.situacao !== SituacaoCompra.ORCAMENTO) { throw new InvalidOperationError('Somente compras em orçamento podem ser finalizadas') }

    if (this.itens.length === 0) { throw new InvalidOperationError('Não é possível finalizar compras sem itens') }

    if (this.valorTotal === 0) { throw new InvalidOperationError('O valor total da compra deve ser maior que zero para finalizar.') }

    this.#changeSituacao(SituacaoCompra.FINALIZADA)
  }

  cancelar (motivoCancelamento?: string): void {
    if (this.props.situacao !== SituacaoCompra.ORCAMENTO) { throw new InvalidOperationError('Somente compras em orçamento podem ser canceladas') }
    this.#changeSituacao(SituacaoCompra.CANCELADA)
    this.props.motivoCancelamento = motivoCancelamento
    this.props.deletedAt = new Date()
    this.props.active = false
  }

  #changeSituacao (situacao: SituacaoCompra): void {
    this.props.situacao = situacao
    this.setUpdateAt()
  }

  #ensureIsOrcamento (): void {
    if (this.props.situacao !== SituacaoCompra.ORCAMENTO) {
      throw new InvalidOperationError('Somente compras em orçamento podem ser modificadas')
    }
  }

  activate (): void {
    this.setUpdateAt()
    CompraEntity.validate({ ...this.props, active: true, deletedAt: null })
    this.active = true
    this.deletedAt = null
  }

  inactivate (): void {
    this.setUpdateAt()
    CompraEntity.validate({ ...this.props, active: false, deletedAt: new Date() })
    this.active = false
    this.deletedAt = new Date()
  }

  private setUpdateAt (): void {
    this.props.updatedAt = new Date()
  }

  get id (): number | null {
    return this.props.id ?? null
  }

  get idNaturezaOperacao (): number {
    return this.props.idNaturezaOperacao
  }

  get dataCompra (): Date {
    return this.props.dataCompra
  }

  get situacao (): SituacaoCompra {
    return this.props.situacao!
  }

  get metodoPagamento (): MetodoPagamento {
    return this.props.metodoPagamento
  }

  get valorDesconto (): number {
    return this.props.valorDesconto!
  }

  get valorFrete (): number {
    return this.props.valorFrete!
  }

  get valorOutrasDespesas (): number {
    return this.props.valorOutrasDespesas!
  }

  get itens (): CompraItemEntity[] {
    return this.props.itens!
  }

  get valorProdutos (): number {
    return this.itens.reduce((acc, item) => acc + item.valorTotal, 0)
  }

  get valorTotal (): number {
    return this.valorProdutos +
      this.props.valorFrete! +
      this.props.valorOutrasDespesas! -
      this.props.valorDesconto!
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

  get motivoCancelamento (): string | null {
    return this.props.motivoCancelamento ?? null
  }

  static validate (props: CompraProps): void {
    const validator = CompraValidatorFactory()
    const isValid = validator.validate(props)
    if (!isValid) {
      const errors = validator.errors!
      throw new EntityValidationError(errors)
    }
  }
}
