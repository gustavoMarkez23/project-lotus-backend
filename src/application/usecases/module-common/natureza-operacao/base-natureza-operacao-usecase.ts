import { type GetNaturezaOperacaoRepository } from '@/application/protocols/natureza-operacao/get-natureza-operacao-repository'
import { type NaturezaOperacaoEntity } from '@/domain/entities/module-common/natureza-operacao.entity'
import { NotFoundError } from '@/domain/errors/not-found-error'

export abstract class BaseNaturezaOperacaoUsecase {
  constructor (
    protected readonly getNaturezaOperacaoRepository: GetNaturezaOperacaoRepository
  ) {}

  protected async getEntity (id: number): Promise<NaturezaOperacaoEntity> {
    const entity = await this.getNaturezaOperacaoRepository.findById(id)
    if (!entity) throw new NotFoundError(`NaturezaOperacao not found using ID ${id}`)
    return entity
  }
}
