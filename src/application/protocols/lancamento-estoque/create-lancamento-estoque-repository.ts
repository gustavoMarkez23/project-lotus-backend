import { type LancamentoEstoqueEntity } from '@/domain/entities/module-estoque/lancamento-estoque.entity'

export interface CreateLancamentoEstoqueRepository {
  create(data: LancamentoEstoqueEntity): Promise<LancamentoEstoqueEntity>
}
