import { type GetGrupoRepository } from '@/application/protocols/grupo/get-grupo-repository'
import { type UpdateGrupoRepository } from '@/application/protocols/grupo/update-grupo-repository'
import { GrupoOutputMapper, type InputUpdateGrupoDto, type OutputGrupo } from '@/domain/dtos/module-estoque/grupo-dtos'
import { type GrupoEntity } from '@/domain/entities/module-estoque/grupo.entity'
import { NotFoundError } from '@/domain/errors/not-found-error'
import { type UpdateGrupo } from '@/domain/protocols/module-estoque/grupo/update-grupo'

export class UpdateGrupoUsecase implements UpdateGrupo {
  constructor (
    private readonly getGrupoRepository: GetGrupoRepository,
    private readonly updateGrupoRepository: UpdateGrupoRepository
  ) {}

  async execute (input: InputUpdateGrupoDto): Promise<OutputGrupo> {
    const entity = await this.getEntity(input.id)
    entity.update(input.descricao)
    await this.updateGrupoRepository.update(entity, input.id)
    return GrupoOutputMapper(entity)
  }

  private async getEntity (id: number): Promise<GrupoEntity> {
    const entity = await this.getGrupoRepository.findById(id)
    if (!entity) throw new NotFoundError(`Grupo not found using ID ${id}`)
    return entity
  }
}
