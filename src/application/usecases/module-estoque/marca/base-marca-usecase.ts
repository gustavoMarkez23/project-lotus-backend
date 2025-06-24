import { type GetMarcaRepository } from '@/application/protocols/marca/get-marca-repository'
import { type MarcaEntity } from '@/domain/entities/module-estoque/marca.entity'
import { NotFoundError } from '@/domain/errors/not-found-error'

export abstract class BaseMarcaUsecase {
  constructor (
    protected readonly getMarcaRepository: GetMarcaRepository
  ) {}

  protected async getEntity (id: number): Promise<MarcaEntity> {
    const entity = await this.getMarcaRepository.findById(id)
    if (!entity) throw new NotFoundError(`Marca not found using ID ${id}`)
    return entity
  }
}
