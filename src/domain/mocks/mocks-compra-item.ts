import { faker } from '@faker-js/faker'
import { CompraItemEntity, type CompraItemProps } from '@/domain/entities/module-estoque/compra-item.entity'

export const mockCompraItem = (): CompraItemEntity => new CompraItemEntity(mockCompraItemProps({}))
export const mockCompraItemProps = (props: Partial<CompraItemProps>): CompraItemProps => ({
  id: props.id ?? null,
  idProduto: props.idProduto ?? faker.number.int(),
  quantidade: props.quantidade ?? faker.number.float({ min: 1, max: 100, fractionDigits: 2 }),
  valorUnitario: props.valorUnitario ?? faker.number.float({ min: 1, max: 1000, fractionDigits: 2 })
})

// export const mockMarcaEntity = (): MarcaEntity => new MarcaEntity(mockMarcaProps({}))

// export const mockOutputMarca = (): OutputMarca => ({
//   id: faker.number.int(),
//   descricao: faker.person.firstName(),
//   active: true,
//   createdAt: faker.date.anytime(),
//   updatedAt: faker.date.anytime(),
//   deletedAt: null
