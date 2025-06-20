import { type CreateLocalEstoqueRepositoryDto } from '@/domain/dtos/module-estoque/local-estoque-dtos'
import { type LocalEstoqueEntity } from '@/domain/entities/module-estoque/local-estoque.entity'

export interface CreateLocalEstoqueRepository {
  create(data: CreateLocalEstoqueRepositoryDto): Promise<LocalEstoqueEntity>
}
