import { LancamentoEstoqueEntity } from '@/domain/entities/module-estoque/lancamento-estoque.entity'
import { type LancamentoEstoqueOrigem } from '@/domain/enums/lancamento-estoque-origem.enum'
import { type LancamentoEstoqueTipo } from '@/domain/enums/lancamento-estoque-tipo.enum'
import { type LancamentoEstoque } from '@prisma/client'

export const LancamentoEstoqueModelMapper = (data: LancamentoEstoque): LancamentoEstoqueEntity => (new LancamentoEstoqueEntity(
  {
    ...data,
    quantidade: Number(data.quantidade),
    tipo: data.tipo as LancamentoEstoqueTipo,
    origem: data.origem as LancamentoEstoqueOrigem
  }
))
