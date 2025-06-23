import { type GetUnidadeMedidaRepository } from '@/application/protocols/unidade-medida/get-unidade-medida-repository'
import { type OutputUnidadeMedida, UnidadeMedidaOutputMapper } from '@/domain/dtos/module-estoque/unidade-medida-dtos'
import { type GetUnidadeMedida } from '@/domain/protocols/module-estoque/unidade-medida/get-unidade-medida'

export class GetUnidadeMedidaUsecase implements GetUnidadeMedida {
  constructor (private readonly getUnidadeMedidaRepository: GetUnidadeMedidaRepository) {}
  async execute (input: string): Promise<OutputUnidadeMedida | null> {
    const output = await this.getUnidadeMedidaRepository.findByCodigo(input)
    if (output) { return UnidadeMedidaOutputMapper(output) }
    return null
  }
}
