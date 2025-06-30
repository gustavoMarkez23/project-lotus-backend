import { type EstoqueEntity } from '@/domain/entities/module-estoque/estoque.entity'

export interface SaveEstoqueRepository {
  save(data: EstoqueEntity): Promise<EstoqueEntity>
}
