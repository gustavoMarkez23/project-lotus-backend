import { type GetMarcaRepository } from '@/application/protocols/marca/get-marca-repository'
import { type UpdateMarcaRepository } from '@/application/protocols/marca/update-marca-repository'
import { type InputUpdateMarcaDto, MarcaOutputMapper, type OutputMarca } from '@/domain/dtos/module-estoque/marca-dtos'
import { type UpdateMarca } from '@/domain/protocols/module-estoque/marca/update-marca'
import { BaseMarcaUsecase } from '@/application/usecases/module-estoque/marca/base-marca-usecase'

export class UpdateMarcaUsecase extends BaseMarcaUsecase implements UpdateMarca {
  constructor (
    getMarcaRepository: GetMarcaRepository,
    private readonly updateMarcaRepository: UpdateMarcaRepository
  ) {
    super(getMarcaRepository)
  }

  async execute (input: InputUpdateMarcaDto): Promise<OutputMarca> {
    const entity = await this.getEntity(input.id)
    entity.update(input.descricao)
    await this.updateMarcaRepository.update(entity, input.id)
    return MarcaOutputMapper(entity)
  }
}
