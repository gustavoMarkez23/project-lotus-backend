import { type CreateUnidadeMedidaRepository } from '@/application/protocols/unidade-medida/create-unidade-medida-repository'
import { UnidadeMedidaEntity } from '@/domain/entities/module-estoque/unidade-medida.entity'
import { type CreateUnidadeMedidaRepositoryDto } from '@/domain/dtos/module-estoque/unidade-medida-dtos'

export const mockCreateUnidadeMedidaRepository = (): CreateUnidadeMedidaRepository => {
  class CreateUnidadeMedidaRepositoryStub implements CreateUnidadeMedidaRepository {
    async create (data: CreateUnidadeMedidaRepositoryDto): Promise<UnidadeMedidaEntity> {
      return await Promise.resolve(new UnidadeMedidaEntity({ ...data }))
    }
  }
  return new CreateUnidadeMedidaRepositoryStub()
}
