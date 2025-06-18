import { faker } from '@faker-js/faker'
import { type CompraProps } from '@/domain/entities/module-estoque/compra.entity'
import { mockCompraItem } from '@/domain/mocks'
import { SituacaoCompra } from '@/domain/enums/situacao-compra.enum'
import { MetodoPagamento } from '@/domain/enums/metodo-pagamento.enum'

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

  itens: props.itens ?? [mockCompraItem(), mockCompraItem()]
})

// export const mockMarcaEntity = (): MarcaEntity => new MarcaEntity(mockMarcaProps({}))

// export const mockOutputMarca = (): OutputMarca => ({
//   id: faker.number.int(),
//   descricao: faker.person.firstName(),
//   active: true,
//   createdAt: faker.date.anytime(),
//   updatedAt: faker.date.anytime(),
//   deletedAt: null
