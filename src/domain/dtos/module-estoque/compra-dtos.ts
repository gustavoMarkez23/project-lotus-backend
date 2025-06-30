import { type CompraItemProps } from '@/domain/entities/module-estoque/compra-item.entity'
import { type MetodoPagamento } from '@/domain/enums/metodo-pagamento.enum'
import { type SituacaoCompra } from '@/domain/enums/situacao-compra.enum'
import { type OutputCompraItem } from './compra-item-dtos'

export type InputCreateCompraDto = {
  idNaturezaOperacao: number
  dataCompra: Date
  metodoPagamento: MetodoPagamento
  valorDesconto?: number
  valorFrete?: number
  valorOutrasDespesas?: number
  itens?: CompraItemProps[]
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
  itens: OutputCompraItem[]
  createdAt: Date
  updatedAt: Date | null
  deletedAt: Date | null
  active: boolean
}
