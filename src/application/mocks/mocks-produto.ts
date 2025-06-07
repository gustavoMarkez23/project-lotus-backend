import { ProdutoEntity } from '@/domain/entities/module-common/produto.entity'
import { type CreateProdutoRepository } from '../protocols/produto/create-produto-repository'
import { type CreateProdutoRepositoryDto } from '@/domain/dtos/module-common/produto-dtos'
import { faker } from '@faker-js/faker'

export const mockCreateProdutoRepository = (): CreateProdutoRepository => {
  class CreateProdutoRepositoryStub implements CreateProdutoRepository {
    async create (data: CreateProdutoRepositoryDto): Promise<ProdutoEntity> {
      return await Promise.resolve(new ProdutoEntity({ ...data, id: faker.number.int() }))
    }
  }
  return new CreateProdutoRepositoryStub()
}
