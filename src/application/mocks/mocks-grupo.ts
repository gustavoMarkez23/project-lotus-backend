import { faker } from '@faker-js/faker'
import { mockGrupoProps, mockOutputGrupo } from '@/domain/mocks'
import { GrupoEntity } from '@/domain/entities/module-estoque/grupo.entity'
import { type InputCreateGrupoDto, type OutputGrupo, type CreateGrupoRepositoryDto } from '@/domain/dtos/module-estoque/grupo-dtos'
import { type CreateGrupo } from '@/domain/protocols/module-estoque/grupo/create-grupo'
import { type GetGrupoRepository } from '@/application/protocols/grupo/get-grupo-repository'
import { type CreateGrupoRepository } from '@/application/protocols/grupo/create-grupo-repository'
import { type UpdateGrupoRepository } from '../protocols/grupo/update-grupo-repository'
import { type GetGrupo } from '@/domain/protocols/module-estoque/grupo/get-grupo'

export const mockCreateGrupoRepository = (): CreateGrupoRepository => {
  class CreateGrupoRepositoryStub implements CreateGrupoRepository {
    async create (data: CreateGrupoRepositoryDto): Promise<GrupoEntity> {
      return await Promise.resolve(new GrupoEntity({ ...data, id: faker.number.int() }))
    }
  }
  return new CreateGrupoRepositoryStub()
}
export const mockGetGrupoRepository = (): GetGrupoRepository => {
  class GetGrupoRepositoryStub implements GetGrupoRepository {
    async findById (id: number): Promise<GrupoEntity> {
      return await Promise.resolve(new GrupoEntity(mockGrupoProps({ id })))
    }
  }
  return new GetGrupoRepositoryStub()
}
export const mockUpdateGrupoRepository = (): UpdateGrupoRepository => {
  class UpdateGrupoRepositoryStub implements UpdateGrupoRepository {
    async update (data: GrupoEntity, id: number): Promise<void> {}
  }
  return new UpdateGrupoRepositoryStub()
}

export const mockCreateGrupoUsecase = (): CreateGrupo => {
  class CreateGrupoUsecaseStub implements CreateGrupo {
    async execute (input: InputCreateGrupoDto): Promise<OutputGrupo> {
      return mockOutputGrupo()
    }
  }
  return new CreateGrupoUsecaseStub()
}
export const mockgetGrupoUsecase = (): GetGrupo => {
  class GetGrupoUsecaseStub implements GetGrupo {
    async execute (input: number): Promise<OutputGrupo> {
      return await Promise.resolve(mockOutputGrupo())
    }
  }
  return new GetGrupoUsecaseStub()
}
