import { type GetNaturezaOperacaoRepository } from '@/application/protocols/natureza-operacao/get-natureza-operacao-repository'
import { type UpdateNaturezaOperacaoRepository } from '@/application/protocols/natureza-operacao/update-natureza-operacao-repository'
import { BaseNaturezaOperacaoUsecase } from '@/application/usecases/module-common/natureza-operacao/base-natureza-operacao-usecase'
import { type OutputNaturezaOperacao } from '@/domain/dtos/module-common/natureza-operacao-dtos'
import { type DeactivateNaturezaOperacao } from '@/domain/protocols/module-common/natureza-operacao/deactivate-natureza-operacao'

export class DeactivateNaturezaOperacaoUsecase extends BaseNaturezaOperacaoUsecase implements DeactivateNaturezaOperacao {
  constructor (
    getNaturezaOperacaoRepository: GetNaturezaOperacaoRepository,
    private readonly updateNaturezaOperacaoRepository: UpdateNaturezaOperacaoRepository
  ) {
    super(getNaturezaOperacaoRepository)
  }

  async execute (input: number): Promise<OutputNaturezaOperacao> {
    const entity = await this.getEntity(input)
    entity.inactivate()
    await this.updateNaturezaOperacaoRepository.update(entity, input)
    return entity
  }
}
