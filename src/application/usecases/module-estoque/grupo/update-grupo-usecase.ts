import { type GetGrupoRepository } from '@/application/protocols/grupo/get-grupo-repository'
import { type UpdateGrupoRepository } from '@/application/protocols/grupo/update-grupo-repository'
import { GrupoOutputMapper, type InputUpdateGrupoDto, type OutputGrupo } from '@/domain/dtos/module-estoque/grupo-dtos'
import { type UpdateGrupo } from '@/domain/protocols/module-estoque/grupo/update-grupo'
import { BaseGrupoUsecase } from '@/application/usecases/module-estoque/grupo/base-grupo-usecase'

export class UpdateGrupoUsecase extends BaseGrupoUsecase implements UpdateGrupo {
  constructor (
    getGrupoRepository: GetGrupoRepository,
    private readonly updateGrupoRepository: UpdateGrupoRepository
  ) {
    super(getGrupoRepository)
  }

  async execute (input: InputUpdateGrupoDto): Promise<OutputGrupo> {
    const entity = await this.getEntity(input.id)
    entity.update(input.descricao)
    await this.updateGrupoRepository.update(entity, input.id)
    return GrupoOutputMapper(entity)
  }
}
