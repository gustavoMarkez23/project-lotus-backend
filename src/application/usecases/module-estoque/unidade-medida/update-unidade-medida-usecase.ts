import { type GetUnidadeMedidaRepository } from '@/application/protocols/unidade-medida/get-unidade-medida-repository'
import { type UpdateUnidadeMedidaRepository } from '@/application/protocols/unidade-medida/update-unidade-medida-repository'
import { type InputUpdateUnidadeMedidaDto, type OutputUnidadeMedida, UnidadeMedidaOutputMapper } from '@/domain/dtos/module-estoque/unidade-medida-dtos'
import { type UpdateUnidadeMedida } from '@/domain/protocols/module-estoque/unidade-medida/update-unidade-medida'
import { BaseUnidadeMedidaUsecase } from '@/application/usecases/module-estoque/unidade-medida/base-unidade-medida-usecase'

export class UpdateUnidadeMedidaUsecase extends BaseUnidadeMedidaUsecase implements UpdateUnidadeMedida {
  constructor (
    getUnidadeMedidaRepository: GetUnidadeMedidaRepository,
    private readonly updateUnidadeMedidaRepository: UpdateUnidadeMedidaRepository
  ) {
    super(getUnidadeMedidaRepository)
  }

  async execute (input: InputUpdateUnidadeMedidaDto): Promise<OutputUnidadeMedida> {
    const entity = await this.getEntity(input.codigo)
    entity.update(input.descricao)
    await this.updateUnidadeMedidaRepository.update(entity, input.codigo)
    return UnidadeMedidaOutputMapper(entity)
  }
}
