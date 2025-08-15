import { type EstoqueEntity } from '@/domain/entities/module-estoque/estoque.entity'

export interface GetEstoqueByProdutoAndLocalEstoqueRepository {
  findByProdutoAndLocal(idProduto: number, idLocalEstoque: number): Promise<EstoqueEntity | null>
}
