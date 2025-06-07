import { faker } from '@faker-js/faker'
import { UnidadeMedidaEntity, type UnidadeMedidaProps } from '@/domain/entities/module-estoque/unidade-medida.entity'

export const mockUnidadeMedidaProps = (props: Partial<UnidadeMedidaProps>): UnidadeMedidaProps => ({
  codigo: props.codigo ?? faker.string.alpha({ length: { min: 2, max: 2 } }),
  descricao: props.descricao ?? faker.person.firstName(),
  createdAt: props.createdAt ?? faker.date.anytime(),
  updatedAt: props.updatedAt ?? faker.date.anytime(),
  deletedAt: props.deletedAt ?? null,
  active: props.active ?? true
})

export const mockUnidadeMedidaEntity = (): UnidadeMedidaEntity => new UnidadeMedidaEntity(mockUnidadeMedidaProps({}))
