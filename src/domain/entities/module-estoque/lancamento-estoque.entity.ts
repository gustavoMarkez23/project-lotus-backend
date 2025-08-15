import { type LancamentoEstoqueOrigem } from '@/domain/enums/lancamento-estoque-origem.enum'
import { type LancamentoEstoqueTipo } from '@/domain/enums/lancamento-estoque-tipo.enum'
import { Entity } from '@/domain/entities/module-common/entity'
import { LancamentoEstoqueValidatorFactory } from '@/domain/validators/lancamento-estoque.validator'
import { EntityValidationError } from '@/domain/errors/validation-error'

export type LancamentoEstoqueProps = {
  id?: number | null
  idProduto: number
  idLocalEstoque: number
  quantidade: number
  data?: Date
  observacao?: string | null
  idReferencia?: number | null
  tipo: LancamentoEstoqueTipo
  origem: LancamentoEstoqueOrigem
}

export class LancamentoEstoqueEntity extends Entity<LancamentoEstoqueProps> {
  constructor (protected readonly props: LancamentoEstoqueProps) {
    super(props)
    LancamentoEstoqueEntity.validate(props)
    props.data = props.data ?? new Date()
    props.idReferencia = props.idReferencia ?? null
    props.observacao = props.observacao ?? ''
  }

  get id (): number | null {
    return this.props.id ?? null
  }

  get idProduto (): number {
    return this.props.idProduto
  }

  get idLocalEstoque (): number {
    return this.props.idLocalEstoque
  }

  get quantidade (): number {
    return this.props.quantidade
  }

  get data (): Date {
    return this.props.data!
  }

  get observacao (): string | null {
    return this.props.observacao!
  }

  get idReferencia (): number | null {
    return this.props.idReferencia!
  }

  get tipo (): LancamentoEstoqueTipo {
    return this.props.tipo
  }

  get origem (): LancamentoEstoqueOrigem {
    return this.props.origem
  }

  static validate (props: LancamentoEstoqueProps): void {
    const validator = LancamentoEstoqueValidatorFactory()
    const isValid = validator.validate(props)
    if (!isValid) {
      const errors = validator.errors!
      throw new EntityValidationError(errors)
    }
  }
}
