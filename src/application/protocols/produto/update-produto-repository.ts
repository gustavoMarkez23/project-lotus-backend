import { type ProdutoEntity } from '@/domain/entities/module-common/produto.entity'

export interface UpdateProdutoRepository {
  update(data: ProdutoEntity, id: number): Promise<void>
}
