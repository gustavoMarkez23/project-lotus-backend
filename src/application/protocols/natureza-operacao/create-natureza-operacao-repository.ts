import { type CreateNaturezaOperacaoRepositoryDto } from '@/domain/dtos/module-common/natureza-operacao-dtos'
import { type NaturezaOperacaoEntity } from '@/domain/entities/module-common/natureza-operacao.entity'

export interface CreateNaturezaOperacaoRepository {
  create(data: CreateNaturezaOperacaoRepositoryDto): Promise<NaturezaOperacaoEntity>
}
