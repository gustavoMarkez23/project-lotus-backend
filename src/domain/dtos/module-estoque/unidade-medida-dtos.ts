import { type UnidadeMedidaEntity } from '@/domain/entities/module-estoque/unidade-medida.entity'

export type InputCreateUnidadeMedidaDto = {
  id: string
  description: string
}
export type CreateUnidadeMedidaRepositoryDto = {
  id: string
  description: string
  createdAt: Date
  updatedAt: Date
  deletedAt: Date | null
  active: boolean
}
export type InputGetUnidadeMedidaDto = {
  id: string
}
export type InputUpdateUnidadeMedidaDto = {
  id: string
  description: string
}

export type OutputUnidadeMedida = {
  id: string | null
  description: string
  createdAt: Date
  updatedAt: Date | null
  deletedAt: Date | null
  active: boolean
}

export const UnidadeMedidaOutputMapper = (entity: UnidadeMedidaEntity): OutputUnidadeMedida => (entity.toJSON())
