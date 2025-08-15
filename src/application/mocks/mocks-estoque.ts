import { EstoqueEntity } from '@/domain/entities/module-estoque/estoque.entity'
import { type GetEstoqueByProdutoAndLocalEstoqueRepository } from '../protocols/estoque/get-estoque-by-produto-and-localestoque-repository'
import { mockEstoqueEntity, mockEstoqueProps } from '@/domain/mocks/mocks-estoque'
import { type SaveEstoqueRepository } from '../protocols/estoque/save-estoque-repository'

export const mockGetEstoqueByProdutoAndLocalEstoqueRepository = (): GetEstoqueByProdutoAndLocalEstoqueRepository => {
  class GetEstoqueByProdutoAndLocalEstoqueRepositoryStub implements GetEstoqueByProdutoAndLocalEstoqueRepository {
    async findByProdutoAndLocal (idProduto: number, idLocalEstoque: number): Promise<EstoqueEntity | null> {
      return await Promise.resolve(new EstoqueEntity(mockEstoqueProps({ idProduto, idLocalEstoque })))
    }
  }
  return new GetEstoqueByProdutoAndLocalEstoqueRepositoryStub()
}
export const mockSaveEstoqueRepository = (): SaveEstoqueRepository => {
  class SaveEstoqueRepositoryStub implements SaveEstoqueRepository {
    async save (data: EstoqueEntity): Promise<EstoqueEntity> {
      return await Promise.resolve(mockEstoqueEntity())
    }
  }
  return new SaveEstoqueRepositoryStub()
}
