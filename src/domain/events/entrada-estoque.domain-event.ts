import { LancamentoEstoqueOrigem } from '@/domain/enums/lancamento-estoque-origem.enum'
import { LancamentoEstoqueTipo } from '@/domain/enums/lancamento-estoque-tipo.enum'
import { AbstractLancamentoEstoqueDomainEvent } from '@/domain/events/abstract-lancamento-estoque.domain-event'

export class EntradaEstoqueDomainEvent extends AbstractLancamentoEstoqueDomainEvent {
  readonly tipo = LancamentoEstoqueTipo.ENTRADA
  readonly origem = LancamentoEstoqueOrigem.COMPRA
  constructor (
    readonly idProduto: number,
    readonly idLocalEstoque: number,
    readonly quantidade: number,
    readonly idReferencia?: number,
    readonly observacao?: string
  ) {
    super(idProduto, idLocalEstoque, quantidade, idReferencia, observacao ?? 'Entrada de produto no estoque')
  }
}
