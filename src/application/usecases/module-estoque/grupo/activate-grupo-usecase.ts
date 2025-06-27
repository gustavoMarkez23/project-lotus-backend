import { type GetGrupoRepository } from '@/application/protocols/grupo/get-grupo-repository'
import { type UpdateGrupoRepository } from '@/application/protocols/grupo/update-grupo-repository'
import { GrupoOutputMapper, type OutputGrupo } from '@/domain/dtos/module-estoque/grupo-dtos'
import { type ActivateGrupo } from '@/domain/protocols/module-estoque/grupo/activate-grupo'
import { BaseGrupoUsecase } from '@/application/usecases/module-estoque/grupo/base-grupo-usecase'

export class ActivateGrupoUsecase extends BaseGrupoUsecase implements ActivateGrupo {
  constructor (
    getGrupoRepository: GetGrupoRepository,
    private readonly updateGrupoRepository: UpdateGrupoRepository
  ) {
    super(getGrupoRepository)
  }

  async execute (input: number): Promise<OutputGrupo> {
    const entity = await this.getEntity(input)
    entity.activate()
    await this.updateGrupoRepository.update(entity, input)
    return GrupoOutputMapper(entity)
  }
}
