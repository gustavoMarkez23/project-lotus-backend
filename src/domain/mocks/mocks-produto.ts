import { faker } from '@faker-js/faker'
import { type ProdutoProps } from '@/domain/entities/module-common/produto.entity'

export const mockProdutoProps = (props: Partial<ProdutoProps>): ProdutoProps => ({
  id: props.id ?? null,
  descricao: props.descricao ?? faker.commerce.productName(),
  valorVendaVista: props.valorVendaVista ?? parseFloat(faker.commerce.price({ min: 10, max: 100 })),
  valorVendaPrazo: props.valorVendaPrazo ?? parseFloat(faker.commerce.price({ min: 20, max: 200 })),
  codigoBarra: props.codigoBarra ?? faker.string.numeric(13),
  valorCusto: props.valorCusto ?? parseFloat(faker.commerce.price({ min: 5, max: 50 })),
  margemLucro: props.margemLucro ?? parseFloat(faker.finance.amount({ min: 5, max: 30, dec: 2 })),
  idGrupo: props.idGrupo ?? faker.number.int({ min: 1, max: 10 }),
  idMarca: props.idMarca ?? faker.number.int({ min: 1, max: 10 }),
  idUnidadeMedida: props.idUnidadeMedida ?? faker.string.alpha(2),
  createdAt: props.createdAt ?? faker.date.anytime(),
  updatedAt: props.updatedAt ?? faker.date.anytime(),
  deletedAt: props.deletedAt ?? null,
  ativo: props.ativo ?? true
})
