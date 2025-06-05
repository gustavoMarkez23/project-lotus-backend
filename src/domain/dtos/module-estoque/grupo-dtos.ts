import { type GrupoEntity } from '@/domain/entities/module-estoque/grupo.entity'

export type InputCreateGrupoDto = {
  descricao: string
}
export type CreateGrupoRepositoryDto = {
  descricao: string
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
  descricao: string
  createdAt: Date
  updatedAt: Date | null
  deletedAt: Date | null
  active: boolean
}

export const GrupoOutputMapper = (entity: GrupoEntity): OutputGrupo => (entity.toJSON())
