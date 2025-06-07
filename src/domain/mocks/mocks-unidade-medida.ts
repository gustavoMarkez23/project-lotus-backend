import { faker } from '@faker-js/faker'
import { UnidadeMedidaEntity, type UnidadeMedidaProps } from '@/domain/entities/module-estoque/unidade-medida.entity'
import { type OutputUnidadeMedida } from '@/domain/dtos/module-estoque/unidade-medida-dtos'

export const mockUnidadeMedidaProps = (props: Partial<UnidadeMedidaProps>): UnidadeMedidaProps => ({
  codigo: props.codigo ?? faker.string.alpha({ length: { min: 2, max: 2 } }),
  descricao: props.descricao ?? faker.person.firstName(),
  createdAt: props.createdAt ?? faker.date.anytime(),
  updatedAt: props.updatedAt ?? faker.date.anytime(),
  deletedAt: props.deletedAt ?? null,
  active: props.active ?? true
})

export const mockUnidadeMedidaEntity = (): UnidadeMedidaEntity => new UnidadeMedidaEntity(mockUnidadeMedidaProps({}))

export const mockOutputUnidadeMedida = (): OutputUnidadeMedida => ({
  codigo: faker.string.alpha({ length: { min: 2, max: 2 } }),
  descricao: faker.person.firstName(),
  active: true,
  createdAt: faker.date.anytime(),
  updatedAt: faker.date.anytime(),
  deletedAt: null
})
