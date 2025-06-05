import { type MarcaEntity } from '@/domain/entities/module-estoque/marca.entity'

export type InputCreateMarcaDto = {
  descricao: string
}
export type CreateMarcaRepositoryDto = {
  descricao: string
  createdAt: Date
  updatedAt: Date
  deletedAt: Date | null
  active: boolean
}
export type InputGetMarcaDto = {
  id: number
}
export type InputUpdateMarcaDto = {
  id: number
  descricao: string
}
export type OutputMarca = {
  id: number | null
  descricao: string
  createdAt: Date
  updatedAt: Date | null
  deletedAt: Date | null
  active: boolean
}

export const MarcaOutputMapper = (entity: MarcaEntity): OutputMarca => (entity.toJSON())
