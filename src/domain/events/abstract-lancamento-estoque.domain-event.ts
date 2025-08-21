import { type LancamentoEstoqueOrigem } from '@/domain/enums/lancamento-estoque-origem.enum'
import { type LancamentoEstoqueTipo } from '@/domain/enums/lancamento-estoque-tipo.enum'
import { AbstractDomainEvent } from '@/domain/events/abstract-domain.domain-event'

export abstract class AbstractLancamentoEstoqueDomainEvent extends AbstractDomainEvent {
  abstract readonly tipo: LancamentoEstoqueTipo
  abstract readonly origem: LancamentoEstoqueOrigem
  constructor (
    readonly idProduto: number,
    readonly idLocalEstoque: number,
    readonly quantidade: number,
    readonly idReferencia?: number,
    readonly observacao?: string
  ) {
    super()
  }
}
