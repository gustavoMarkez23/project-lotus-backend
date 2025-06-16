import { faker } from '@faker-js/faker'
import { type CompraProps, MetodoPagamento, SituacaoCompra } from '@/domain/entities/module-estoque/compra.entity'
import { CompraItemEntity, type CompraItemProps } from '@/domain/entities/module-estoque/compra-item.entity'

export const mockCompraItem = (): CompraItemEntity => new CompraItemEntity(mockCompraItemProps({}))
export const mockCompraItemProps = (props: Partial<CompraItemProps>): CompraItemProps => ({
  id: props.id ?? null,
  idProduto: props.idProduto ?? faker.number.int(),
  quantidade: props.quantidade ?? faker.number.float({ min: 1, max: 100, fractionDigits: 2 }),
  valorUnitario: props.valorUnitario ?? faker.number.float({ min: 1, max: 1000, fractionDigits: 2 })
})
export const mockCompraProps = (props: Partial<CompraProps>): CompraProps => ({
  id: props.id ?? null,
  idNaturezaOperacao: props.idNaturezaOperacao ?? faker.number.int(),

  dataCompra: props.dataCompra ?? faker.date.anytime(),
  situacao: props.situacao ?? faker.helpers.arrayElement<SituacaoCompra>([SituacaoCompra.ORCAMENTO, SituacaoCompra.CANCELADA, SituacaoCompra.FINALIZADA]),
  metodoPagamento: props.metodoPagamento ?? faker.helpers.arrayElement<MetodoPagamento>([MetodoPagamento.VISTA, MetodoPagamento.PRAZO]),

  valorDesconto: props.valorDesconto ?? faker.number.float({ min: 0, max: 100, fractionDigits: 2 }),
  valorFrete: props.valorFrete ?? faker.number.float({ min: 0, max: 200, fractionDigits: 2 }),
  valorOutrasDespesas: props.valorOutrasDespesas ?? faker.number.float({ min: 0, max: 100, fractionDigits: 2 }),

  createdAt: props.createdAt ?? faker.date.anytime(),
  updatedAt: props.updatedAt ?? faker.date.anytime(),
  deletedAt: props.deletedAt ?? null,
  active: props.active ?? true,

  itens: [
    mockCompraItem(), mockCompraItem()
  ]
})

// export const mockMarcaEntity = (): MarcaEntity => new MarcaEntity(mockMarcaProps({}))

// export const mockOutputMarca = (): OutputMarca => ({
//   id: faker.number.int(),
//   descricao: faker.person.firstName(),
//   active: true,
//   createdAt: faker.date.anytime(),
//   updatedAt: faker.date.anytime(),
//   deletedAt: null
