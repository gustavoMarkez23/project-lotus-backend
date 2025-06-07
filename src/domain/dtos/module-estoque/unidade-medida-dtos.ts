import { type UnidadeMedidaEntity } from '@/domain/entities/module-estoque/unidade-medida.entity'

export type InputCreateUnidadeMedidaDto = {
  codigo: string
  descricao: string
}
export type CreateUnidadeMedidaRepositoryDto = {
  codigo: string
  descricao: string
  createdAt: Date
  updatedAt: Date
  deletedAt: Date | null
  active: boolean
}
export type InputGetUnidadeMedidaDto = {
  codigo: string
}
export type InputUpdateUnidadeMedidaDto = {
  codigo: string
  descricao: string
}

export type OutputUnidadeMedida = {
  codigo: string | null
  descricao: string
  createdAt: Date
  updatedAt: Date | null
  deletedAt: Date | null
  active: boolean
}

export const UnidadeMedidaOutputMapper = (entity: UnidadeMedidaEntity): OutputUnidadeMedida => (entity.toJSON())
