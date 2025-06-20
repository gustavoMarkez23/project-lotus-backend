import { faker } from '@faker-js/faker'
import { LocalEstoqueEntity, type LocalEstoqueProps } from '@/domain/entities/module-estoque/local-estoque.entity'
import { type OutputLocalEstoque } from '@/domain/dtos/module-estoque/local-estoque-dtos'

export const mockLocalEstoqueProps = (props: Partial<LocalEstoqueProps>): LocalEstoqueProps => ({
  id: props.id ?? null,
  descricao: props.descricao ?? faker.person.firstName(),
  createdAt: props.createdAt ?? faker.date.anytime(),
  updatedAt: props.updatedAt ?? faker.date.anytime(),
  deletedAt: props.deletedAt ?? null,
  active: props.active ?? true
})

export const mockLocalEstoqueEntity = (): LocalEstoqueEntity => new LocalEstoqueEntity(mockLocalEstoqueProps({}))

export const mockOutputLocalEstoque = (): OutputLocalEstoque => ({
  id: faker.number.int(),
  descricao: faker.person.firstName(),
  active: true,
  createdAt: faker.date.anytime(),
  updatedAt: faker.date.anytime(),
  deletedAt: null
})
