import { faker } from '@faker-js/faker'
import { type MarcaProps } from '@/domain/entities/module-estoque/marca.entity'

export const mockMarcaProps = (props: Partial<MarcaProps>): MarcaProps => ({
  id: props.id ?? null,
  description: props.description ?? faker.person.firstName(),
  createdAt: props.createdAt ?? faker.date.anytime(),
  updatedAt: props.updatedAt ?? faker.date.anytime(),
  deletedAt: props.deletedAt ?? null,
  active: props.active ?? true
})
