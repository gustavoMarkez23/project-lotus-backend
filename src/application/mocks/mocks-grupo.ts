import { faker } from '@faker-js/faker'
import { mockGrupoProps } from '@/domain/mocks'
import { GrupoEntity } from '@/domain/entities/module-estoque/grupo.entity'
import { type CreateGrupoRepositoryDto } from '@/domain/dtos/module-estoque/grupo-dtos'
import { type GetGrupoRepository } from '@/application/protocols/grupo/get-grupo-repository'
import { type CreateGrupoRepository } from '@/application/protocols/grupo/create-grupo-repository'
import { type UpdateGrupoRepository } from '@/application/protocols/grupo/update-grupo-repository'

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
