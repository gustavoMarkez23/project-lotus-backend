import { faker } from '@faker-js/faker'
import { CompraItemEntity, type CompraItemProps } from '@/domain/entities/module-estoque/compra-item.entity'
import { type OutputCompraItem } from '@/domain/dtos/module-estoque/compra-item-dtos'
import { type ValidateCompraItem } from '@/domain/protocols/module-estoque/compra/validate-compra-item'

export const mockCompraItemEntity = (): CompraItemEntity => new CompraItemEntity(mockCompraItemProps({}))
export const mockCompraItemProps = (props: Partial<CompraItemProps>): CompraItemProps => ({
  id: props.id ?? null,
  idProduto: props.idProduto ?? faker.number.int(),
  quantidade: props.quantidade ?? faker.number.float({ min: 1, max: 100, fractionDigits: 2 }),
  valorUnitario: props.valorUnitario ?? faker.number.float({ min: 1, max: 1000, fractionDigits: 2 }),
  createdAt: props.createdAt ?? faker.date.anytime(),
  deletedAt: props.deletedAt ?? null
})

export const mockOutputCompraItem = (): OutputCompraItem => {
  const quantidade = faker.number.float({ min: 1, max: 100, fractionDigits: 2 })
  const valorTotal = faker.number.float({ min: 1, max: 100, fractionDigits: 2 })
  const valorUnitario = quantidade * valorTotal
  return {
    id: faker.number.int(),
    idProduto: faker.number.int(),
    quantidade,
    valorTotal,
    valorUnitario
  }
}

export const mockValidateCompraItemHandler = (): ValidateCompraItem => {
  class ValidateCompraItemHandlerStub implements ValidateCompraItem {
    async handle (input: CompraItemProps[]): Promise<void> {}
  }
  return new ValidateCompraItemHandlerStub()
}

// export const mockMarcaEntity = (): MarcaEntity => new MarcaEntity(mockMarcaProps({}))

// export const mockOutputMarca = (): OutputMarca => ({
//   id: faker.number.int(),
//   descricao: faker.person.firstName(),
//   active: true,
//   createdAt: faker.date.anytime(),
//   updatedAt: faker.date.anytime(),
//   deletedAt: null
