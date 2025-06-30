import { faker } from '@faker-js/faker'
import { EstoqueEntity, type EstoqueProps } from '@/domain/entities/module-estoque/estoque.entity'

export const mockEstoqueProps = (props: Partial<EstoqueProps>): EstoqueProps => ({
  id: props.id ?? null,
  idProduto: props.idProduto ?? faker.number.int({ min: 1, max: 10 }),
  idLocalEstoque: props.idLocalEstoque ?? faker.number.int({ min: 1, max: 10 }),
  quantidade: props.quantidade ?? faker.number.float({ min: 1, max: 10 }),
  createdAt: props.createdAt ?? faker.date.anytime(),
  updatedAt: props.updatedAt ?? faker.date.anytime(),
  deletedAt: props.deletedAt ?? null,
  active: props.active ?? true
})
export const mockEstoqueEntity = (): EstoqueEntity => (new EstoqueEntity(mockEstoqueProps({})))
