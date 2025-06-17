import { CompraValidatorFactory } from '@/domain/validators/compra-validator'
import { Entity } from '@/domain/entities/module-common/entity'
import { type CompraItemEntity } from '@/domain/entities/module-estoque/compra-item.entity'
import { EntityValidationError } from '@/domain/errors/validation-error'

// export const SituacaoCompra = {
//   ORCAMENTO: 'ORCAMENTO',
//   FINALIZADA: 'FINALIZADA',
//   CANCELADA: 'CANCELADA'
// } as const

// export type SituacaoCompra = typeof SituacaoCompra[keyof typeof SituacaoCompra]

// export const MetodoPagamento = {
//   VISTA: 'VISTA',
//   PRAZO: 'PRAZO'
// } as const

// export type MetodoPagamento = typeof MetodoPagamento[keyof typeof MetodoPagamento]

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

  static validate (props: CompraProps): void {
    const validator = CompraValidatorFactory()
    const isValid = validator.validate(props)
    console.log(validator)
    if (!isValid) {
      const errors = validator.errors!
      throw new EntityValidationError(errors)
    }
  }
}
