import { Entity } from '../module-common/entity'
import { type CompraItemEntity } from './compra-item.entity'

export enum SituacaoCompra {
  ORCAMENTO = 'ORCAMENTO',
  FINALIZADA = 'FINALIZADA',
  CANCELADA = 'CANCELADA'
}
export enum MetodoPagamento {
  VISTA = 'VISTA',
  PRAZO = 'PRAZO'
}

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
  constructor (props: CompraProps) {
    super(props)
    // CompraEntity.validate(props)
    this.props.situacao = this.props.situacao ?? 'ORCAMENTO'
    this.props.valorDesconto = this.props.valorDesconto ?? 0
    this.props.valorFrete = this.props.valorFrete ?? 0
    this.props.valorOutrasDespesas = this.props.valorOutrasDespesas ?? 0
    this.props.itens = this.props.itens ?? []
    this.props.createdAt = this.props.createdAt ?? new Date()
    this.props.updatedAt = this.props.updatedAt ?? new Date()
    this.props.active = this.props.active ?? true
  }
  // static validate (props: CompraProps): void {
  //   const validator = CompraValidatorFactory()
  //   const isValid = validator.validate(props)
  //   if (!isValid) {
  //     const errors = validator.errors!
  //     throw new EntityValidationError(errors)
  //   }
  // }
}
