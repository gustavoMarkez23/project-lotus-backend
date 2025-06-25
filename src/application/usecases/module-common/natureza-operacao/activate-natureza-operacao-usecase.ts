import { BaseNaturezaOperacaoUsecase } from '@/application/usecases/module-common/natureza-operacao/base-natureza-operacao-usecase'
import { type ActivateNaturezaOperacao } from '@/domain/protocols/module-common/natureza-operacao/activate-natureza-operacao'
import { type GetNaturezaOperacaoRepository } from '@/application/protocols/natureza-operacao/get-natureza-operacao-repository'
import { type UpdateNaturezaOperacaoRepository } from '@/application/protocols/natureza-operacao/update-natureza-operacao-repository'
import { type OutputNaturezaOperacao } from '@/domain/dtos/module-common/natureza-operacao-dtos'

export class ActivateNaturezaOperacaoUsecase extends BaseNaturezaOperacaoUsecase implements ActivateNaturezaOperacao {
  constructor (
    getNaturezaOperacaoRepository: GetNaturezaOperacaoRepository,
    private readonly updateNaturezaOperacaoRepository: UpdateNaturezaOperacaoRepository
  ) {
    super(getNaturezaOperacaoRepository)
  }

  async execute (input: number): Promise<OutputNaturezaOperacao> {
    const entity = await this.getEntity(input)
    entity.activate()
    await this.updateNaturezaOperacaoRepository.update(entity, input)
    return entity
  }
}
