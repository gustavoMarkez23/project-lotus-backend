import { type LocalEstoqueEntity } from '@/domain/entities/module-estoque/local-estoque.entity'

export interface GetLocalEstoqueRepository {
  findById(id: number): Promise<LocalEstoqueEntity | null>
}
