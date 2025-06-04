import { faker } from '@faker-js/faker'
import { type MarcaProps } from '@/domain/entities/module-estoque/marca.entity'
import { type OutputMarca } from '@/domain/dtos/module-estoque/marca-dtos'

export const mockMarcaProps = (props: Partial<MarcaProps>): MarcaProps => ({
  id: props.id ?? null,
  description: props.description ?? faker.person.firstName(),
  createdAt: props.createdAt ?? faker.date.anytime(),
  updatedAt: props.updatedAt ?? faker.date.anytime(),
  deletedAt: props.deletedAt ?? null,
  active: props.active ?? true
})

export const mockOutputMarca = (): OutputMarca => ({
  id: faker.number.int(),
  description: faker.person.firstName(),
  active: true,
  createdAt: faker.date.anytime(),
  updatedAt: faker.date.anytime(),
  deletedAt: null
})
