import { type NaturezaOperacaoEntity } from '@/domain/entities/module-common/natureza-operacao.entity'

export interface UpdateNaturezaOperacaoRepository {
  update(data: NaturezaOperacaoEntity, id: number): Promise<void>
}
