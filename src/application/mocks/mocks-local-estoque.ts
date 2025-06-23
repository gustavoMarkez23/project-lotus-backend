import { faker } from '@faker-js/faker'
import { type CreateLocalEstoqueRepository } from '@/application/protocols/local-estoque/create-local-estoque-repository'
import { LocalEstoqueEntity } from '@/domain/entities/module-estoque/local-estoque.entity'
import { type CreateLocalEstoqueRepositoryDto, type InputCreateLocalEstoqueDto, type OutputLocalEstoque } from '@/domain/dtos/module-estoque/local-estoque-dtos'
import { type CreateLocalEstoque } from '@/domain/protocols/module-estoque/local-estoque/create-local-estoque'
import { mockLocalEstoqueProps, mockOutputLocalEstoque } from '@/domain/mocks'
import { type GetLocalEstoqueRepository } from '@/application/protocols/local-estoque/get-local-estoque-repository'

export const mockCreateLocalEstoqueRepository = (): CreateLocalEstoqueRepository => {
  class CreateLocalEstoqueRepositoryStub implements CreateLocalEstoqueRepository {
    async create (data: CreateLocalEstoqueRepositoryDto): Promise<LocalEstoqueEntity> {
      return await Promise.resolve(new LocalEstoqueEntity({ ...data, id: faker.number.int() }))
    }
  }
  return new CreateLocalEstoqueRepositoryStub()
}
export const mockGetLocalEstoqueRepository = (): GetLocalEstoqueRepository => {
  class GetLocalEstoqueRepositoryStub implements GetLocalEstoqueRepository {
    async findById (id: number): Promise<LocalEstoqueEntity> {
      return await Promise.resolve(new LocalEstoqueEntity(mockLocalEstoqueProps({ id })))
    }
  }
  return new GetLocalEstoqueRepositoryStub()
}
export const mockCreateLocalEstoqueUsecase = (): CreateLocalEstoque => {
  class CreateLocalEstoqueUsecaseStub implements CreateLocalEstoque {
    async execute (input: InputCreateLocalEstoqueDto): Promise<OutputLocalEstoque> {
      return mockOutputLocalEstoque()
    }
  }
  return new CreateLocalEstoqueUsecaseStub()
}
