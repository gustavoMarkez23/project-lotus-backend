import { type LocalEstoqueEntity } from '@/domain/entities/module-estoque/local-estoque.entity'

export interface UpdateLocalEstoqueRepository {
  update(data: LocalEstoqueEntity, id: number): Promise<void>
}
