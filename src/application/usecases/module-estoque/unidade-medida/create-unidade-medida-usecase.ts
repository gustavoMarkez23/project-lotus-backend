import { type CreateUnidadeMedidaRepository } from '@/application/protocols/unidade-medida/create-unidade-medida-repository'
import { type InputCreateUnidadeMedidaDto, type OutputUnidadeMedida, UnidadeMedidaOutputMapper } from '@/domain/dtos/module-estoque/unidade-medida-dtos'
import { UnidadeMedidaEntity } from '@/domain/entities/module-estoque/unidade-medida.entity'
import { type CreateUnidadeMedida } from '@/domain/protocols/module-estoque/unidade-medida/create-unidade-medida'

export class CreateUnidadeMedidaUsecase implements CreateUnidadeMedida {
  constructor (private readonly createEntityRepository: CreateUnidadeMedidaRepository) {}
  async execute (input: InputCreateUnidadeMedidaDto): Promise<OutputUnidadeMedida> {
    const entity = new UnidadeMedidaEntity(input)
    const unidadeMedida = await this.createEntityRepository.create(entity.toJSON())
    return UnidadeMedidaOutputMapper(unidadeMedida)
  }
}
