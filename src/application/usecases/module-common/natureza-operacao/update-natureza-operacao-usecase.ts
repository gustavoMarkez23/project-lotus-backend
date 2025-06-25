import { type GetNaturezaOperacaoRepository } from '@/application/protocols/natureza-operacao/get-natureza-operacao-repository'
import { type UpdateNaturezaOperacaoRepository } from '@/application/protocols/natureza-operacao/update-natureza-operacao-repository'
import { type InputUpdateNaturezaOperacaoDto, NaturezaOperacaoOutputMapper, type OutputNaturezaOperacao } from '@/domain/dtos/module-common/natureza-operacao-dtos'
import { type UpdateNaturezaOperacao } from '@/domain/protocols/module-common/natureza-operacao/update-natureza-operacao'
import { BaseNaturezaOperacaoUsecase } from '@/application/usecases/module-common/natureza-operacao/base-natureza-operacao-usecase'

export class UpdateNaturezaOperacaoUsecase extends BaseNaturezaOperacaoUsecase implements UpdateNaturezaOperacao {
  constructor (
    getNaturezaOperacaoRepository: GetNaturezaOperacaoRepository,
    private readonly updateNaturezaOperacaoRepository: UpdateNaturezaOperacaoRepository
  ) {
    super(getNaturezaOperacaoRepository)
  }

  async execute (input: InputUpdateNaturezaOperacaoDto): Promise<OutputNaturezaOperacao> {
    const entity = await this.getEntity(input.id)
    entity.update(input)
    await this.updateNaturezaOperacaoRepository.update(entity, input.id)
    return NaturezaOperacaoOutputMapper(entity)
  }
}
