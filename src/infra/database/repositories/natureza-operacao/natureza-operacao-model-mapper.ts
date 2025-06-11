import { NaturezaOperacaoEntity } from '@/domain/entities/module-common/natureza-operacao.entity'
import { type NaturezaOperacao } from '@prisma/client'

export const NaturezaOperacaoModelMapper = (model: NaturezaOperacao): NaturezaOperacaoEntity => new NaturezaOperacaoEntity(model)
