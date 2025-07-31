import { type CompraItemProps, type CompraItemEntity } from '@/domain/entities/module-estoque/compra-item.entity'

export type InputCompraItemDto = {
  idProduto: number
  quantidade: number
  valorUnitario: number
}

export type InputAddItemCompraDto = {
  idCompra: number
  itens: CompraItemProps[]
}

export type InputUpdateItemCompraDto = {
  idCompra: number
  item: {
    idItem: number
    quantidade: number
    valorUnitario: number
  }
}

export type InputRemoveItemCompraDto = {
  idCompra: number
  idItem: number
}

export type OutputCompraItem = {
  id: number | null
  idProduto: number
  quantidade: number
  valorUnitario: number
  valorTotal: number
}

export const CompraItemOutputMapper = (compraItem: CompraItemEntity): OutputCompraItem => {
  const valorTotal = compraItem.valorTotal
  return { ...compraItem.toJSON(), valorTotal }
}
