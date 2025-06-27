import { NaturezaOperacaoOutputMapper, type OutputNaturezaOperacao } from '@/domain/dtos/module-common/natureza-operacao-dtos'
import { type GetNaturezaOperacao } from '@/domain/protocols/module-common/natureza-operacao/get-natureza-operacao'
import { BaseNaturezaOperacaoUsecase } from '@/application/usecases/module-common/natureza-operacao/base-natureza-operacao-usecase'

export class GetNaturezaOperacaoUsecase extends BaseNaturezaOperacaoUsecase implements GetNaturezaOperacao {
  async execute (id: number): Promise<OutputNaturezaOperacao> {
    const output = await this.getEntity(id)
    return NaturezaOperacaoOutputMapper(output)
  }
}
