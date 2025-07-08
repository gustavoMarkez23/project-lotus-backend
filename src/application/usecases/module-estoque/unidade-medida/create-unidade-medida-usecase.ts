import { type CreateUnidadeMedidaRepository } from '@/application/protocols/unidade-medida/create-unidade-medida-repository'
import { type GetUnidadeMedidaRepository } from '@/application/protocols/unidade-medida/get-unidade-medida-repository'
import { type InputCreateUnidadeMedidaDto, type OutputUnidadeMedida, UnidadeMedidaOutputMapper } from '@/domain/dtos/module-estoque/unidade-medida-dtos'
import { UnidadeMedidaEntity } from '@/domain/entities/module-estoque/unidade-medida.entity'
import { type CreateUnidadeMedida } from '@/domain/protocols/module-estoque/unidade-medida/create-unidade-medida'
import { BaseUnidadeMedidaUsecase } from '@/application/usecases/module-estoque/unidade-medida/base-unidade-medida-usecase'

export class CreateUnidadeMedidaUsecase extends BaseUnidadeMedidaUsecase implements CreateUnidadeMedida {
  constructor (
    getUnidadeMedidaRepository: GetUnidadeMedidaRepository,
    private readonly createEntityRepository: CreateUnidadeMedidaRepository
  ) {
    super(getUnidadeMedidaRepository)
  }

  async execute (input: InputCreateUnidadeMedidaDto): Promise<OutputUnidadeMedida> {
    const entity = new UnidadeMedidaEntity(input)
    await this.validateIfEntityExists(entity.codigo)
    const unidadeMedida = await this.createEntityRepository.create(entity.toJSON())
    return UnidadeMedidaOutputMapper(unidadeMedida)
  }
}
