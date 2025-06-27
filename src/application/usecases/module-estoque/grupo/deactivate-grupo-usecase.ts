import { type GetGrupoRepository } from '@/application/protocols/grupo/get-grupo-repository'
import { type UpdateGrupoRepository } from '@/application/protocols/grupo/update-grupo-repository'
import { GrupoOutputMapper, type OutputGrupo } from '@/domain/dtos/module-estoque/grupo-dtos'
import { type DeactivateGrupo } from '@/domain/protocols/module-estoque/grupo/deactivate-grupo'
import { BaseGrupoUsecase } from '@/application/usecases/module-estoque/grupo/base-grupo-usecase'

export class DeactivateGrupoUsecase extends BaseGrupoUsecase implements DeactivateGrupo {
  constructor (
    getGrupoRepository: GetGrupoRepository,
    private readonly updateGrupoRepository: UpdateGrupoRepository
  ) {
    super(getGrupoRepository)
  }

  async execute (input: number): Promise<OutputGrupo> {
    const entity = await this.getEntity(input)
    entity.inactivate()
    await this.updateGrupoRepository.update(entity, input)
    return GrupoOutputMapper(entity)
  }
}
