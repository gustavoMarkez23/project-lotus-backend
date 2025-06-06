import { faker } from '@faker-js/faker'
import { type CreateGrupoRepository } from '@/application/protocols/grupo/create-grupo-repository'
import { GrupoEntity } from '@/domain/entities/module-estoque/grupo.entity'
import { type InputCreateGrupoDto, type OutputGrupo, type CreateGrupoRepositoryDto } from '@/domain/dtos/module-estoque/grupo-dtos'
import { type CreateGrupo } from '@/domain/protocols/module-estoque/grupo/create-grupo'
import { mockOutputGrupo } from '@/domain/mocks'

export const mockCreateGrupoRepository = (): CreateGrupoRepository => {
  class CreateGrupoRepositoryStub implements CreateGrupoRepository {
    async create (data: CreateGrupoRepositoryDto): Promise<GrupoEntity> {
      return await Promise.resolve(new GrupoEntity({ ...data, id: faker.number.int() }))
    }
  }
  return new CreateGrupoRepositoryStub()
}

export const mockCreateGrupoUsecase = (): CreateGrupo => {
  class CreateGrupoUsecaseStub implements CreateGrupo {
    async execute (input: InputCreateGrupoDto): Promise<OutputGrupo> {
      return mockOutputGrupo()
    }
  }
  return new CreateGrupoUsecaseStub()
}
