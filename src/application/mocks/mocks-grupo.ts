import { faker } from '@faker-js/faker'
import { type CreateGrupoRepository } from '@/application/protocols/grupo/create-grupo-repository'
import { GrupoEntity } from '@/domain/entities/module-estoque/grupo.entity'
import { type CreateGrupoRepositoryDto } from '@/domain/dtos/module-estoque/grupo-dtos'

export const mockCreateGrupoRepository = (): CreateGrupoRepository => {
  class CreateGrupoRepositoryStub implements CreateGrupoRepository {
    async create (data: CreateGrupoRepositoryDto): Promise<GrupoEntity> {
      return await Promise.resolve(new GrupoEntity({ ...data, id: faker.number.int() }))
    }
  }
  return new CreateGrupoRepositoryStub()
}
