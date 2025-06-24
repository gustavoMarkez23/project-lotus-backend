import { type GetMarcaRepository } from '@/application/protocols/marca/get-marca-repository'
import { type UpdateMarcaRepository } from '@/application/protocols/marca/update-marca-repository'
import { type InputUpdateMarcaDto, MarcaOutputMapper, type OutputMarca } from '@/domain/dtos/module-estoque/marca-dtos'
import { type MarcaEntity } from '@/domain/entities/module-estoque/marca.entity'
import { NotFoundError } from '@/domain/errors/not-found-error'
import { type UpdateMarca } from '@/domain/protocols/module-estoque/marca/update-marca'

export class UpdateMarcaUsecase implements UpdateMarca {
  constructor (
    private readonly getMarcaRepository: GetMarcaRepository,
    private readonly updateMarcaRepository: UpdateMarcaRepository
  ) {}

  async execute (input: InputUpdateMarcaDto): Promise<OutputMarca> {
    const entity = await this.getEntity(input.id)
    entity.update(input.descricao)
    await this.updateMarcaRepository.update(entity, input.id)
    return MarcaOutputMapper(entity)
  }

  private async getEntity (id: number): Promise<MarcaEntity> {
    const entity = await this.getMarcaRepository.findById(id)
    if (!entity) throw new NotFoundError(`Marca not found using ID ${id}`)
    return entity
  }
}
