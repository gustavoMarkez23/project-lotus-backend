import { type GetNaturezaOperacaoRepository } from '@/application/protocols/natureza-operacao/get-natureza-operacao-repository'
import { NaturezaOperacaoOutputMapper, type OutputNaturezaOperacao } from '@/domain/dtos/module-common/natureza-operacao-dtos'
import { type GetNaturezaOperacao } from '@/domain/protocols/module-common/natureza-operacao/get-natureza-operacao'

export class GetNaturezaOperacaoUsecase implements GetNaturezaOperacao {
  constructor (private readonly getNaturezaOperacaoRepository: GetNaturezaOperacaoRepository) {}
  async execute (id: number): Promise<OutputNaturezaOperacao | null> {
    const output = await this.getNaturezaOperacaoRepository.findById(id)
    if (output) { return NaturezaOperacaoOutputMapper(output) }
    return null
  }
}
