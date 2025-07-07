import { type OutputUnidadeMedida, UnidadeMedidaOutputMapper } from '@/domain/dtos/module-estoque/unidade-medida-dtos'
import { type GetUnidadeMedida } from '@/domain/protocols/module-estoque/unidade-medida/get-unidade-medida'
import { BaseUnidadeMedidaUsecase } from '@/application/usecases/module-estoque/unidade-medida/base-unidade-medida-usecase'

export class GetUnidadeMedidaUsecase extends BaseUnidadeMedidaUsecase implements GetUnidadeMedida {
  async execute (input: string): Promise<OutputUnidadeMedida> {
    const output = await this.getEntity(input)
    return UnidadeMedidaOutputMapper(output)
  }
}
