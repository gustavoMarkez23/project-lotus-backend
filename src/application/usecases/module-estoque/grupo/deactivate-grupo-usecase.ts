import { type GetGrupoRepository } from '@/application/protocols/grupo/get-grupo-repository'
import { type UpdateGrupoRepository } from '@/application/protocols/grupo/update-grupo-repository'
import { type OutputGrupo } from '@/domain/dtos/module-estoque/grupo-dtos'
import { type GrupoEntity } from '@/domain/entities/module-estoque/grupo.entity'
import { NotFoundError } from '@/domain/errors/not-found-error'
import { type DeactivateGrupo } from '@/domain/protocols/module-estoque/grupo/deactivate-grupo'

export class DeactivateGrupoUsecase implements DeactivateGrupo {
  constructor (
    private readonly getGrupoRepository: GetGrupoRepository,
    private readonly updateGrupoRepository: UpdateGrupoRepository
  ) {}

  async execute (input: number): Promise<OutputGrupo> {
    const entity = await this.getEntity(input)
    entity.inactivate()
    await this.updateGrupoRepository.update(entity, input)
    return entity
  }

  private async getEntity (id: number): Promise<GrupoEntity> {
    const entity = await this.getGrupoRepository.findById(id)
    if (!entity) throw new NotFoundError(`Grupo not found using ID ${id}`)
    return entity
  }
}
