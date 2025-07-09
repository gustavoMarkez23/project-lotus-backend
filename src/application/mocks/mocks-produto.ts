import { faker } from '@faker-js/faker'
import { mockProdutoProps } from '@/domain/mocks'
import { type CreateProdutoRepositoryDto } from '@/domain/dtos/module-common/produto-dtos'
import { ProdutoEntity } from '@/domain/entities/module-common/produto.entity'
import { type UpdateProdutoRepository, type CreateProdutoRepository, type GetManyProdutoRepository, type GetProdutoRepository } from '@/application/protocols/produto'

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

export const mockGetProdutoRepository = (): GetProdutoRepository => {
  class GetProdutoRepositoryStub implements GetProdutoRepository {
    async findById (id: number): Promise<ProdutoEntity | null> {
      return await Promise.resolve(new ProdutoEntity(mockProdutoProps({ id })))
    }
  }
  return new GetProdutoRepositoryStub()
}

export const mockUpdateProdutoRepository = (): UpdateProdutoRepository => {
  class UpdateProdutoRepositoryStub implements UpdateProdutoRepository {
    async update (data: ProdutoEntity, id: number): Promise<void> {}
  }
  return new UpdateProdutoRepositoryStub()
}
