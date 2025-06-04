import { type MarcaEntity } from '@/domain/entities/module-estoque/marca.entity'

export type InputCreateMarcaDto = {
  description: string
}
export type CreateMarcaRepositoryDto = {
  description: string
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
  description: string
  createdAt: Date
  updatedAt: Date | null
  deletedAt: Date | null
  active: boolean
}

export const MarcaOutputMapper = (entity: MarcaEntity): OutputMarca => (entity.toJSON())
