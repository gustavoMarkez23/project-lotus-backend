import { type InputCreateNaturezaOperacaoDto, NaturezaOperacaoOutputMapper, type OutputNaturezaOperacao } from '@/domain/dtos/module-common/natureza-operacao-dtos'
import { NaturezaOperacaoEntity } from '@/domain/entities/module-common/natureza-operacao.entity'
import { type CreateNaturezaOperacao } from '@/domain/protocols/module-common/natureza-operacao/create-natureza-operacao'
import { type CreateNaturezaOperacaoRepository } from '@/application/protocols/natureza-operacao/create-natureza-operacao-repository'

export class CreateNaturezaOperacaoUsecase implements CreateNaturezaOperacao {
  constructor (private readonly createNaturezaOperacaoRepository: CreateNaturezaOperacaoRepository) {}
  async execute (input: InputCreateNaturezaOperacaoDto): Promise<OutputNaturezaOperacao> {
    const entity = new NaturezaOperacaoEntity(input)
    const naturezaOperacao = await this.createNaturezaOperacaoRepository.create(entity.toJSON())
    return NaturezaOperacaoOutputMapper(naturezaOperacao)
  }
}
