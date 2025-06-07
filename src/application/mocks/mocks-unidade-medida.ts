import { type CreateUnidadeMedidaRepository } from '@/application/protocols/unidade-medida/create-unidade-medida-repository'
import { UnidadeMedidaEntity } from '@/domain/entities/module-estoque/unidade-medida.entity'
import { type InputCreateUnidadeMedidaDto, type OutputUnidadeMedida, type CreateUnidadeMedidaRepositoryDto } from '@/domain/dtos/module-estoque/unidade-medida-dtos'
import { type CreateUnidadeMedida } from '@/domain/protocols/module-estoque/unidade-medida/create-unidade-medida'
import { mockOutputUnidadeMedida } from '@/domain/mocks'

export const mockCreateUnidadeMedidaRepository = (): CreateUnidadeMedidaRepository => {
  class CreateUnidadeMedidaRepositoryStub implements CreateUnidadeMedidaRepository {
    async create (data: CreateUnidadeMedidaRepositoryDto): Promise<UnidadeMedidaEntity> {
      return await Promise.resolve(new UnidadeMedidaEntity({ ...data }))
    }
  }
  return new CreateUnidadeMedidaRepositoryStub()
}

export const mockCreateUnidadeMedidaUsecase = (): CreateUnidadeMedida => {
  class CreateUnidadeMedidaUsecaseStub implements CreateUnidadeMedida {
    async execute (input: InputCreateUnidadeMedidaDto): Promise<OutputUnidadeMedida> {
      return mockOutputUnidadeMedida()
    }
  }
  return new CreateUnidadeMedidaUsecaseStub()
}
