import { faker } from '@faker-js/faker'
import { MarcaEntity } from '@/domain/entities/module-estoque/marca.entity'
import { type InputCreateMarcaDto, type OutputMarca, type CreateMarcaRepositoryDto } from '@/domain/dtos/module-estoque/marca-dtos'
import { type CreateMarca } from '@/domain/protocols/module-estoque/marca/create-marca'
import { mockMarcaProps, mockOutputMarca } from '@/domain/mocks'
import { type CreateMarcaRepository } from '@/application/protocols/marca/create-marca-repository'
import { type GetMarcaRepository } from '@/application/protocols/marca/get-marca-repository'
import { type UpdateMarcaRepository } from '../protocols/marca/update-marca-repository'

export const mockCreateMarcaRepository = (): CreateMarcaRepository => {
  class CreateMarcaRepositoryStub implements CreateMarcaRepository {
    async create (data: CreateMarcaRepositoryDto): Promise<MarcaEntity> {
      return await Promise.resolve(new MarcaEntity({ ...data, id: faker.number.int() }))
    }
  }
  return new CreateMarcaRepositoryStub()
}
export const mockGetMarcaRepository = (): GetMarcaRepository => {
  class GetMarcaRepositoryStub implements GetMarcaRepository {
    async findById (id: number): Promise<MarcaEntity> {
      return await Promise.resolve(new MarcaEntity(mockMarcaProps({ id })))
    }
  }
  return new GetMarcaRepositoryStub()
}

export const mockUpdateMarcaRepository = (): UpdateMarcaRepository => {
  class UpdateMarcaRepositoryStub implements UpdateMarcaRepository {
    async update (data: MarcaEntity, id: number): Promise<void> {}
  }
  return new UpdateMarcaRepositoryStub()
}

export const mockCreateMarcaUsecase = (): CreateMarca => {
  class CreateMarcaUsecaseStub implements CreateMarca {
    async execute (input: InputCreateMarcaDto): Promise<OutputMarca> {
      return mockOutputMarca()
    }
  }
  return new CreateMarcaUsecaseStub()
}
