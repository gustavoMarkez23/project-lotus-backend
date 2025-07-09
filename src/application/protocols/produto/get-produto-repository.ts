import { type ProdutoEntity } from '@/domain/entities/module-common/produto.entity'

export interface GetProdutoRepository {
  findById(id: number): Promise<ProdutoEntity | null>
}
