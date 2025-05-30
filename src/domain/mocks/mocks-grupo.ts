import { faker } from '@faker-js/faker'
import { type GrupoProps } from '@/domain/entities/module-estoque/grupo.entity'

export const mockGrupoProps = (props: Partial<GrupoProps>): GrupoProps => ({
  id: props.id ?? null,
  description: props.description ?? faker.person.firstName(),
  createdAt: props.createdAt ?? faker.date.anytime(),
  updatedAt: props.updatedAt ?? faker.date.anytime(),
  deletedAt: props.deletedAt ?? null,
  active: props.active ?? true
})
