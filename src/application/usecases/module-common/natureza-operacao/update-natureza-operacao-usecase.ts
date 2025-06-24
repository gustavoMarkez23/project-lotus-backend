import { type GetNaturezaOperacaoRepository } from '@/application/protocols/natureza-operacao/get-natureza-operacao-repository'
import { type UpdateNaturezaOperacaoRepository } from '@/application/protocols/natureza-operacao/update-natureza-operacao-repository'
import { type InputUpdateNaturezaOperacaoDto, NaturezaOperacaoOutputMapper, type OutputNaturezaOperacao } from '@/domain/dtos/module-common/natureza-operacao-dtos'
import { type NaturezaOperacaoEntity } from '@/domain/entities/module-common/natureza-operacao.entity'
import { NotFoundError } from '@/domain/errors/not-found-error'
import { type UpdateNaturezaOperacao } from '@/domain/protocols/module-common/natureza-operacao/update-natureza-operacao'

export class UpdateNaturezaOperacaoUsecase implements UpdateNaturezaOperacao {
  constructor (
    private readonly getNaturezaOperacaoRepository: GetNaturezaOperacaoRepository,
    private readonly updateNaturezaOperacaoRepository: UpdateNaturezaOperacaoRepository
  ) {}

  async execute (input: InputUpdateNaturezaOperacaoDto): Promise<OutputNaturezaOperacao> {
    const entity = await this.getEntity(input.id)
    entity.update(input)
    await this.updateNaturezaOperacaoRepository.update(entity, input.id)
    return NaturezaOperacaoOutputMapper(entity)
  }

  private async getEntity (id: number): Promise<NaturezaOperacaoEntity> {
    const entity = await this.getNaturezaOperacaoRepository.findById(id)
    if (!entity) throw new NotFoundError(`NaturezaOperacao not found using ID ${id}`)
    return entity
  }
}
