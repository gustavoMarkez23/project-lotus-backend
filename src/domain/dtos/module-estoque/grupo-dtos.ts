import { type GrupoEntity } from '@/domain/entities/module-estoque/grupo.entity'

export type InputCreateGrupoDto = {
  description: string
}
export type CreateGrupoRepositoryDto = {
  description: string
  createdAt: Date
  updatedAt: Date
  deletedAt: Date | null
  active: boolean
}
export type InputGetGrupoDto = {
  id: number
}
export type InputUpdateGrupoDto = {
  id: number
  descricao: string
}
export type OutputGrupo = {
  id: number | null
  description: string
  createdAt: Date
  updatedAt: Date | null
  deletedAt: Date | null
  active: boolean
}

export const GrupoOutputMapper = (entity: GrupoEntity): OutputGrupo => (entity.toJSON())
