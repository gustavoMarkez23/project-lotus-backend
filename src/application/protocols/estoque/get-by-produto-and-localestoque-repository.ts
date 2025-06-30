import { type EstoqueEntity } from '@/domain/entities/module-estoque/estoque.entity'

export interface GetByProdutoAndLocalEstoqueRepository {
  findByProdutoAndLocal(idProduto: number, idLocalEstoque: number): Promise<EstoqueEntity | null>
}
