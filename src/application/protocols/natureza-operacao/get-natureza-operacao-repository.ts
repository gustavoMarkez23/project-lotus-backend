import { type NaturezaOperacaoEntity } from '@/domain/entities/module-common/natureza-operacao.entity'

export interface GetNaturezaOperacaoRepository {
  findById(id: number): Promise<NaturezaOperacaoEntity | null>
}
