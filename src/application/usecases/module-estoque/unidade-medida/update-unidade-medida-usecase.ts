import { type GetUnidadeMedidaRepository } from '@/application/protocols/unidade-medida/get-unidade-medida-repository'
import { type UpdateUnidadeMedidaRepository } from '@/application/protocols/unidade-medida/update-unidade-medida-repository'
import { type InputUpdateUnidadeMedidaDto, type OutputUnidadeMedida, UnidadeMedidaOutputMapper } from '@/domain/dtos/module-estoque/unidade-medida-dtos'
import { type UnidadeMedidaEntity } from '@/domain/entities/module-estoque/unidade-medida.entity'
import { NotFoundError } from '@/domain/errors/not-found-error'
import { type UpdateUnidadeMedida } from '@/domain/protocols/module-estoque/unidade-medida/update-unidade-medida'

export class UpdateUnidadeMedidaUsecase implements UpdateUnidadeMedida {
  constructor (
    private readonly getUnidadeMedidaRepository: GetUnidadeMedidaRepository,
    private readonly updateUnidadeMedidaRepository: UpdateUnidadeMedidaRepository
  ) {}

  async execute (input: InputUpdateUnidadeMedidaDto): Promise<OutputUnidadeMedida> {
    const entity = await this.getEntity(input.codigo)
    entity.update(input)
    await this.updateUnidadeMedidaRepository.update(entity, input.codigo)
    return UnidadeMedidaOutputMapper(entity)
  }

  private async getEntity (codigo: string): Promise<UnidadeMedidaEntity> {
    const entity = await this.getUnidadeMedidaRepository.findByCodigo(codigo)
    if (!entity) throw new NotFoundError(`UnidadeMedida not found using CODIGO ${codigo}`)
    return entity
  }
}
