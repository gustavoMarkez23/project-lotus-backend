import { type GetMarcaRepository } from '@/application/protocols/marca/get-marca-repository'
import { MarcaOutputMapper, type OutputMarca } from '@/domain/dtos/module-estoque/marca-dtos'
import { type GetMarca } from '@/domain/protocols/module-estoque/marca/get-marca'

export class GetMarcaUsecase implements GetMarca {
  constructor (private readonly getMarcaRepository: GetMarcaRepository) {}
  async execute (id: number): Promise<OutputMarca | null> {
    const output = await this.getMarcaRepository.findById(id)
    if (output) { return MarcaOutputMapper(output) }
    return null
  }
}
