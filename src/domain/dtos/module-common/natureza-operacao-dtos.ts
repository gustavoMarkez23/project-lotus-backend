import { type NaturezaOperacaoEntity } from '@/domain/entities/module-common/natureza-operacao.entity'

export type InputCreateNaturezaOperacaoDto = {
  descricao: string
  cfop: string
}
export type InputUpdateNaturezaOperacaoDto = {
  id: number
  descricao?: string
  cfop?: string
}
export type CreateNaturezaOperacaoRepositoryDto = InputCreateNaturezaOperacaoDto & {
  createdAt: Date
  updatedAt: Date
  deletedAt: Date | null
  active: boolean
}

export type OutputNaturezaOperacao = {
  id: number | null
  descricao: string
  cfop: string
  createdAt: Date
  updatedAt: Date | null
  deletedAt: Date | null
  active: boolean
}

export const NaturezaOperacaoOutputMapper = (entity: NaturezaOperacaoEntity): OutputNaturezaOperacao => (entity.toJSON())
