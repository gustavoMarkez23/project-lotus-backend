import { type GetGrupoRepository } from '@/application/protocols/grupo/get-grupo-repository'
import { type GrupoEntity } from '@/domain/entities/module-estoque/grupo.entity'
import { NotFoundError } from '@/domain/errors/not-found-error'

export abstract class BaseGrupoUsecase {
  constructor (
    protected readonly getGrupoRepository: GetGrupoRepository
  ) {}

  protected async getEntity (id: number): Promise<GrupoEntity> {
    const entity = await this.getGrupoRepository.findById(id)
    if (!entity) throw new NotFoundError(`Grupo not found using ID ${id}`)
    return entity
  }
}
