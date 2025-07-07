import { type GetUnidadeMedidaRepository } from '@/application/protocols/unidade-medida/get-unidade-medida-repository'
import { type UnidadeMedidaEntity } from '@/domain/entities/module-estoque/unidade-medida.entity'
import { NotFoundError } from '@/domain/errors/not-found-error'

export abstract class BaseUnidadeMedidaUsecase {
  constructor (
    protected readonly getUnidadeMedidaRepository: GetUnidadeMedidaRepository
  ) {}

  protected async getEntity (codigo: string): Promise<UnidadeMedidaEntity> {
    const entity = await this.getUnidadeMedidaRepository.findByCodigo(codigo)
    if (!entity) throw new NotFoundError(`UnidadeMedida not found using CODIGO ${codigo}`)
    return entity
  }
}
