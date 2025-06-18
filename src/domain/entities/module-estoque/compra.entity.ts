import { CompraValidatorFactory } from '@/domain/validators/compra-validator'
import { Entity } from '@/domain/entities/module-common/entity'
import { CompraItemEntity } from '@/domain/entities/module-estoque/compra-item.entity'
import { EntityValidationError } from '@/domain/errors/validation-error'
import { SituacaoCompra } from '@/domain/enums/situacao-compra.enum'
import { type MetodoPagamento } from '@/domain/enums/metodo-pagamento.enum'

export type CompraProps = {
  id?: number | null

  idNaturezaOperacao: number

  dataCompra: Date
  situacao: SituacaoCompra
  metodoPagamento: MetodoPagamento

  // valorProdutos: number
  valorDesconto?: number | null
  valorFrete?: number | null
  valorOutrasDespesas?: number | null
  // valorTotal: number

  itens?: CompraItemEntity[]

  createdAt?: Date
  updatedAt?: Date
  deletedAt?: Date | null
  active?: boolean
}
export class CompraEntity extends Entity<CompraProps> {
  constructor (protected readonly props: CompraProps) {
    super(props)
    CompraEntity.validate(props)
    this.props.situacao = this.props.situacao ?? SituacaoCompra.ORCAMENTO
    this.props.valorDesconto = this.props.valorDesconto ?? 0
    this.props.valorFrete = this.props.valorFrete ?? 0
    this.props.valorOutrasDespesas = this.props.valorOutrasDespesas ?? 0
    this.props.itens = this.props.itens ?? []
    this.props.createdAt = this.props.createdAt ?? new Date()
    this.props.updatedAt = this.props.updatedAt ?? new Date()
    this.props.active = this.props.active ?? true
  }

  addItem (idProduto: number, quantidade: number, valorUnitario: number): this {
    const existinsItens = this.itens.find(item => item.idProduto === idProduto)
    if (!existinsItens) {
      const item = new CompraItemEntity({ idProduto, quantidade, valorUnitario })
      this.props.itens?.push(item)
    } else { existinsItens.update(existinsItens.quantidade + quantidade, valorUnitario) }

    return this
  }

  removeItem (idProduto): this {
    this.props.itens = this.itens.filter(item => item.idProduto !== idProduto)
    return this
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
    return this.props.situacao
  }

  get metodoPagamento (): MetodoPagamento {
    return this.props.metodoPagamento
  }

  get valorDesconto (): number {
    return this.props.valorDesconto ?? 0
  }

  get valorFrete (): number {
    return this.props.valorFrete ?? 0
  }

  get valorOutrasDespesas (): number {
    return this.props.valorOutrasDespesas ?? 0
  }

  get itens (): CompraItemEntity[] {
    return this.props.itens ?? []
  }

  get createdAt (): Date {
    return this.props.createdAt!
  }

  get updatedAt (): Date {
    return this.props.updatedAt!
  }

  get deletedAt (): Date | null {
    return this.props.deletedAt ?? null
  }

  get active (): boolean {
    return this.props.active!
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
