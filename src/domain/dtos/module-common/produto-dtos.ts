import { type ProdutoEntity } from '@/domain/entities/module-common/produto.entity'

export type InputCreateProdutoDto = {
  descricao: string
  valorVendaVista: number
  valorVendaPrazo: number
  codigoBarra: string
  valorCusto: number
  margemLucro: number
  idGrupo: number
  idMarca: number
  idUnidadeMedida: string
}

export type InputUpdateProdutoDto = {
  id: number
  descricao?: string
  valorVendaVista?: number
  valorVendaPrazo?: number
  codigoBarra?: string
  valorCusto?: number
  margemLucro?: number
  idGrupo?: number
  idMarca?: number
  idUnidadeMedida?: string
}

export type CreateProdutoRepositoryDto = InputCreateProdutoDto & {
  createdAt: Date
  updatedAt: Date
  deletedAt: Date | null
  active: boolean
}

export type OutputProduto = {
  id: number | null
  descricao: string
  valorVendaVista: number
  valorVendaPrazo: number
  codigoBarra: string
  valorCusto: number
  margemLucro: number
  idGrupo: number
  idMarca: number
  idUnidadeMedida: string
  createdAt: Date
  updatedAt: Date | null
  deletedAt: Date | null
  active: boolean
}

export const ProdutoOutputMapper = (entity: ProdutoEntity): OutputProduto => (entity.toJSON())
