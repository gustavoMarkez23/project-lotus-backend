import { BaseUnidadeMedidaUsecase } from '@/application/usecases/module-estoque/unidade-medida/base-unidade-medida-usecase'
import { type DeactivateUnidadeMedida } from '@/domain/protocols/module-estoque/unidade-medida'
import { type GetUnidadeMedidaRepository } from '@/application/protocols/unidade-medida/get-unidade-medida-repository'
import { type UpdateUnidadeMedidaRepository } from '@/application/protocols/unidade-medida/update-unidade-medida-repository'
import { type OutputUnidadeMedida } from '@/domain/dtos/module-estoque/unidade-medida-dtos'

export class DeactivateUnidadeMedidaUsecase extends BaseUnidadeMedidaUsecase implements DeactivateUnidadeMedida {
  constructor (
    getUnidadeMedidaRepository: GetUnidadeMedidaRepository,
    private readonly updateUnidadeMedidaRepository: UpdateUnidadeMedidaRepository
  ) {
    super(getUnidadeMedidaRepository)
  }

  async execute (input: string): Promise<OutputUnidadeMedida> {
    const entity = await this.getEntity(input)
    entity.inactivate()
    await this.updateUnidadeMedidaRepository.update(entity, input)
    return entity
  }
}
