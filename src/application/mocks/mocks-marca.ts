import { faker } from '@faker-js/faker'
import { MarcaEntity } from '@/domain/entities/module-estoque/marca.entity'
import { type CreateMarcaRepository } from '@/application/protocols/marca/create-marca-repository'
import { type CreateMarcaRepositoryDto } from '@/domain/dtos/module-estoque/marca-dtos'

export const mockCreateMarcaRepository = (): CreateMarcaRepository => {
  class CreateMarcaRepositoryStub implements CreateMarcaRepository {
    async create (data: CreateMarcaRepositoryDto): Promise<MarcaEntity> {
      return await Promise.resolve(new MarcaEntity({ ...data, id: faker.number.int() }))
    }
  }
  return new CreateMarcaRepositoryStub()
}
