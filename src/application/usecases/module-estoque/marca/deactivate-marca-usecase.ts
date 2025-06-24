import { BaseMarcaUsecase } from '@/application/usecases/module-estoque/marca/base-marca-usecase'
import { type DeactivateMarca } from '@/domain/protocols/module-estoque/marca/deactivate-marca'
import { type GetMarcaRepository } from '@/application/protocols/marca/get-marca-repository'
import { type UpdateMarcaRepository } from '@/application/protocols/marca/update-marca-repository'
import { type OutputMarca } from '@/domain/dtos/module-estoque/marca-dtos'

export class DeactivateMarcaUsecase extends BaseMarcaUsecase implements DeactivateMarca {
  constructor (
    getMarcaRepository: GetMarcaRepository,
    private readonly updateMarcaRepository: UpdateMarcaRepository
  ) {
    super(getMarcaRepository)
  }

  async execute (input: number): Promise<OutputMarca> {
    const entity = await this.getEntity(input)
    entity.inactivate()
    await this.updateMarcaRepository.update(entity, input)
    return entity
  }
}
