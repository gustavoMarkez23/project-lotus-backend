import { mockOutputUnidadeMedida, mockUnidadeMedidaProps } from '@/domain/mocks'
import { UnidadeMedidaEntity } from '@/domain/entities/module-estoque/unidade-medida.entity'
import { type CreateUnidadeMedida } from '@/domain/protocols/module-estoque/unidade-medida/create-unidade-medida'
import { type InputCreateUnidadeMedidaDto, type OutputUnidadeMedida, type CreateUnidadeMedidaRepositoryDto } from '@/domain/dtos/module-estoque/unidade-medida-dtos'
import { type CreateUnidadeMedidaRepository } from '@/application/protocols/unidade-medida/create-unidade-medida-repository'
import { type GetUnidadeMedidaRepository } from '@/application/protocols/unidade-medida/get-unidade-medida-repository'
import { type UpdateUnidadeMedidaRepository } from '@/application/protocols/unidade-medida/update-unidade-medida-repository'

export const mockCreateUnidadeMedidaRepository = (): CreateUnidadeMedidaRepository => {
  class CreateUnidadeMedidaRepositoryStub implements CreateUnidadeMedidaRepository {
    async create (data: CreateUnidadeMedidaRepositoryDto): Promise<UnidadeMedidaEntity> {
      return await Promise.resolve(new UnidadeMedidaEntity({ ...data }))
    }
  }
  return new CreateUnidadeMedidaRepositoryStub()
}
export const mockGetUnidadeMedidaRepository = (): GetUnidadeMedidaRepository => {
  class GetUnidadeMedidaRepositoryStub implements GetUnidadeMedidaRepository {
    async findByCodigo (codigo: string): Promise<UnidadeMedidaEntity | null> {
      return await Promise.resolve(new UnidadeMedidaEntity(mockUnidadeMedidaProps({ codigo })))
    }
  }
  return new GetUnidadeMedidaRepositoryStub()
}

export const mockUpdateUnidadeMedidaRepository = (): UpdateUnidadeMedidaRepository => {
  class UpdateUnidadeMedidaRepositoryStub implements UpdateUnidadeMedidaRepository {
    async update (data: UnidadeMedidaEntity, codigo: string): Promise<void> { }
  }
  return new UpdateUnidadeMedidaRepositoryStub()
}

export const mockCreateUnidadeMedidaUsecase = (): CreateUnidadeMedida => {
  class CreateUnidadeMedidaUsecaseStub implements CreateUnidadeMedida {
    async execute (input: InputCreateUnidadeMedidaDto): Promise<OutputUnidadeMedida> {
      return mockOutputUnidadeMedida()
    }
  }
  return new CreateUnidadeMedidaUsecaseStub()
}
