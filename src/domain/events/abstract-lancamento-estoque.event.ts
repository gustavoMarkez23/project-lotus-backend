import { type LancamentoEstoqueOrigem } from '@/domain/enums/lancamento-estoque-origem.enum'
import { type LancamentoEstoqueTipo } from '@/domain/enums/lancamento-estoque-tipo.enum'

export abstract class AbstractLancamentoEstoqueEvent {
  abstract readonly tipo: LancamentoEstoqueTipo
  abstract readonly origem: LancamentoEstoqueOrigem
  constructor (
    readonly idProduto: number,
    readonly idLocalEstoque: number,
    readonly quantidade: number,
    readonly idReferencia?: number,
    readonly observacao?: string
  ) {}
}
