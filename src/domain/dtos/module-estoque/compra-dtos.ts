import { type CompraItemProps } from '@/domain/entities/module-estoque/compra-item.entity'
import { type MetodoPagamento } from '@/domain/enums/metodo-pagamento.enum'
import { type SituacaoCompra } from '@/domain/enums/situacao-compra.enum'
import { type CompraEntity } from '@/domain/entities/module-estoque/compra.entity'
import { CompraItemOutputMapper, type OutputCompraItem } from '@/domain/dtos/module-estoque/compra-item-dtos'

export type InputCreateCompraDto = {
  idNaturezaOperacao: number
  dataCompra: Date
  metodoPagamento: MetodoPagamento
  valorDesconto?: number
  valorFrete?: number
  valorOutrasDespesas?: number
  itens?: CompraItemProps[]
}

export type InputUpdateCompraDto = {
  id: number
  idNaturezaOperacao?: number
  dataCompra?: Date
  metodoPagamento?: MetodoPagamento
  valorDesconto?: number
  valorFrete?: number
  valorOutrasDespesas?: number
  itens?: CompraItemProps[]
}

export type InputAddItemCompraDto = {
  idCompra: number
  itens: CompraItemProps[]
}

export type InputCancelCompraDto = {
  idCompra: number
  motivoCancelamento?: string
}

export type InputRemoveItemCompraDto = {
  idCompra: number
  idItem: number
}

export type InputFinishCompraDto = {
  idCompra: number
  idLocalEstoque: number
}

export type OutputCompra = {
  id: number | null
  idNaturezaOperacao: number
  dataCompra: Date
  situacao: SituacaoCompra
  metodoPagamento: MetodoPagamento
  valorDesconto: number
  valorFrete: number
  valorOutrasDespesas: number
  valorProdutos: number
  valorTotal: number
  motivoCancelamento: string | null
  itens: OutputCompraItem[]
  createdAt: Date
  updatedAt: Date | null
  deletedAt: Date | null
  active: boolean
}

export const CompraOutputMapper = (compra: CompraEntity): OutputCompra => {
  const data = compra.toJSON()
  const valorProdutos = compra.valorProdutos
  const valorTotal = compra.valorTotal
  const valorDesconto = compra.valorDesconto
  const valorFrete = compra.valorFrete
  const valorOutrasDespesas = compra.valorOutrasDespesas
  const itens = compra.itens.map(item => CompraItemOutputMapper(item))
  return { ...data, valorProdutos, valorTotal, valorDesconto, valorOutrasDespesas, valorFrete, itens }
}
