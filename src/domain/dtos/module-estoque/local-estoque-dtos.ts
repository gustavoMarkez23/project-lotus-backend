import { type LocalEstoqueEntity } from '@/domain/entities/module-estoque/local-estoque.entity'

export type InputCreateLocalEstoqueDto = {
  descricao: string
}
export type CreateLocalEstoqueRepositoryDto = {
  descricao: string
  createdAt: Date
  updatedAt: Date
  deletedAt: Date | null
  active: boolean
}
export type InputGetLocalEstoqueDto = {
  id: number
}
export type InputUpdateLocalEstoqueDto = {
  id: number
  descricao: string
}
export type OutputLocalEstoque = {
  id: number | null
  descricao: string
  createdAt: Date
  updatedAt: Date | null
  deletedAt: Date | null
  active: boolean
}

export const LocalEstoqueOutputMapper = (entity: LocalEstoqueEntity): OutputLocalEstoque => (entity.toJSON())
