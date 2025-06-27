import { MarcaOutputMapper, type OutputMarca } from '@/domain/dtos/module-estoque/marca-dtos'
import { type GetMarca } from '@/domain/protocols/module-estoque/marca/get-marca'
import { BaseMarcaUsecase } from '@/application/usecases/module-estoque/marca/base-marca-usecase'

export class GetMarcaUsecase extends BaseMarcaUsecase implements GetMarca {
  async execute (id: number): Promise<OutputMarca> {
    const output = await this.getEntity(id)
    return MarcaOutputMapper(output)
  }
}
