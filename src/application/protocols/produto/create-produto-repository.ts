import { type CreateProdutoRepositoryDto } from '@/domain/dtos/module-common/produto-dtos'
import { type ProdutoEntity } from '@/domain/entities/module-common/produto.entity'

export interface CreateProdutoRepository {
  create(data: CreateProdutoRepositoryDto): Promise<ProdutoEntity>
}
