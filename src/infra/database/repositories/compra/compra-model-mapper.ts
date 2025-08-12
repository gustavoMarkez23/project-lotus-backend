import { CompraItemEntity } from '@/domain/entities/module-estoque/compra-item.entity'
import { CompraEntity } from '@/domain/entities/module-estoque/compra.entity'
import { type MetodoPagamento } from '@/domain/enums/metodo-pagamento.enum'
import { type SituacaoCompra } from '@/domain/enums/situacao-compra.enum'
import { type Decimal } from '@prisma/client/runtime/library'

type ModelCompra = {
  id: number
  idNaturezaOperacao: number
  dataCompra: Date
  situacao: string
  metodoPagamento: string
  valorDesconto: Decimal
  valorFrete: Decimal
  valorOutrasDespesas: Decimal
  motivoCancelamento: string | null
  active: boolean
  createdAt: Date
  updatedAt: Date
  deletedAt: Date | null
  itens: Array<{
    id: number
    idProduto: number
    quantidade: Decimal
    valorUnitario: Decimal
    createdAt: Date
    updatedAt: Date
    deletedAt: Date | null
  }>
}
export const CompraModelMapper = (model: ModelCompra): CompraEntity => {
  const itens = model.itens.map(
    item => new CompraItemEntity({
      id: item.id,
      idProduto: item.idProduto,
      quantidade: Number(item.quantidade),
      valorUnitario: Number(item.valorUnitario),
      updatedAt: item.updatedAt,
      createdAt: item.createdAt
    })
  )
  return new CompraEntity({
    id: model.id,
    idNaturezaOperacao: model.idNaturezaOperacao,
    dataCompra: model.dataCompra,
    situacao: model.situacao as SituacaoCompra,
    metodoPagamento: model.metodoPagamento as MetodoPagamento,
    motivoCancelamento: model.motivoCancelamento,
    valorDesconto: Number(model.valorDesconto),
    valorFrete: Number(model.valorFrete),
    valorOutrasDespesas: Number(model.valorOutrasDespesas),
    active: model.active,
    createdAt: model.createdAt,
    updatedAt: model.updatedAt,
    deletedAt: model.deletedAt,
    itens
  })
}
