import { type ProdutoEntity } from '@/domain/entities/module-common/produto.entity'

export interface GetManyProdutoRepository {
  findManyById(ids: number[]): Promise<ProdutoEntity[]>
}
