import { EstoqueEntity } from '@/domain/entities/module-estoque/estoque.entity'
import { type GetByProdutoAndLocalEstoqueRepository } from '../protocols/estoque/get-by-produto-and-localestoque-repository'
import { mockEstoqueEntity, mockEstoqueProps } from '@/domain/mocks/mocks-estoque'
import { type SaveEstoqueRepository } from '../protocols/estoque/save-estoque-repository'

export const mockGetByProdutoAndLocalEstoqueRepository = (): GetByProdutoAndLocalEstoqueRepository => {
  class GetByProdutoAndLocalEstoqueRepositoryStub implements GetByProdutoAndLocalEstoqueRepository {
    async findByProdutoAndLocal (idProduto: number, idLocalEstoque: number): Promise<EstoqueEntity | null> {
      return await Promise.resolve(new EstoqueEntity(mockEstoqueProps({ idProduto, idLocalEstoque })))
    }
  }
  return new GetByProdutoAndLocalEstoqueRepositoryStub()
}
export const mockSaveEstoqueRepository = (): SaveEstoqueRepository => {
  class SaveEstoqueRepositoryStub implements SaveEstoqueRepository {
    async save (data: EstoqueEntity): Promise<EstoqueEntity> {
      return await Promise.resolve(mockEstoqueEntity())
    }
  }
  return new SaveEstoqueRepositoryStub()
}
