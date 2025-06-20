import { faker } from '@faker-js/faker'
import { mockOutputProduto, mockProdutoProps } from '@/domain/mocks'
import { type InputCreateProdutoDto, type OutputProduto, type CreateProdutoRepositoryDto } from '@/domain/dtos/module-common/produto-dtos'
import { ProdutoEntity } from '@/domain/entities/module-common/produto.entity'
import { type CreateProduto } from '@/domain/protocols/module-common/produto/create-produto'
import { type CreateProdutoRepository } from '@/application/protocols/produto/create-produto-repository'
import { type GetManyProdutoRepository } from '@/application/protocols/produto/get-many-produto-repository'

export const mockCreateProdutoRepository = (): CreateProdutoRepository => {
  class CreateProdutoRepositoryStub implements CreateProdutoRepository {
    async create (data: CreateProdutoRepositoryDto): Promise<ProdutoEntity> {
      return await Promise.resolve(new ProdutoEntity({ ...data, id: faker.number.int() }))
    }
  }
  return new CreateProdutoRepositoryStub()
}

export const mockGetManyProdutoRepository = (): GetManyProdutoRepository => {
  class GetManyProdutoRepositoryStub implements GetManyProdutoRepository {
    async findManyById (ids: number[]): Promise<ProdutoEntity[]> {
      return ids.map(id => new ProdutoEntity(mockProdutoProps({ id })))
    }
  }
  return new GetManyProdutoRepositoryStub()
}

export const mockCreateProdutoUsecase = (): CreateProduto => {
  class CreateProdutoUsecaseStub implements CreateProduto {
    async execute (input: InputCreateProdutoDto): Promise<OutputProduto> {
      return mockOutputProduto()
    }
  }
  return new CreateProdutoUsecaseStub()
}
