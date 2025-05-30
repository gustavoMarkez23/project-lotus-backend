import { faker } from '@faker-js/faker'
import { type UnidadeMedidaProps } from '@/domain/entities/module-estoque/unidade-medida.entity'

export const mockUnidadeMedidaProps = (props: Partial<UnidadeMedidaProps>): UnidadeMedidaProps => ({
  id: props.id ?? faker.string.alpha({ length: { min: 2, max: 2 } }),
  description: props.description ?? faker.person.firstName(),
  createdAt: props.createdAt ?? faker.date.anytime(),
  updatedAt: props.updatedAt ?? faker.date.anytime(),
  deletedAt: props.deletedAt ?? null,
  active: props.active ?? true
})
