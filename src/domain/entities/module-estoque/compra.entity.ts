import { CompraValidatorFactory } from '@/domain/validators/compra-validator'
import { Entity } from '@/domain/entities/module-common/entity'
import { type CompraItemEntity } from '@/domain/entities/module-estoque/compra-item.entity'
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
    this.props.situacao = this.props.situacao ?? SituacaoCompra.ORCAMENTO
    CompraEntity.validate(props)
    this.props.valorDesconto = this.props.valorDesconto ?? 0
    this.props.valorFrete = this.props.valorFrete ?? 0
    this.props.valorOutrasDespesas = this.props.valorOutrasDespesas ?? 0
    this.props.itens = this.props.itens ?? []
    this.props.createdAt = this.props.createdAt ?? new Date()
    this.props.updatedAt = this.props.updatedAt ?? new Date()
    this.props.active = this.props.active ?? true
  }

  // addItem (idProduto: number, quantidade: number, valorUnitario: number): this {
  //   const item = new CompraItemEntity({ idProduto, quantidade, valorUnitario })
  //   this.props.itens?.push(item)
  //   return this
  // }

  static validate (props: CompraProps): void {
    const validator = CompraValidatorFactory()
    const isValid = validator.validate(props)
    if (!isValid) {
      const errors = validator.errors!
      throw new EntityValidationError(errors)
    }
  }
}
