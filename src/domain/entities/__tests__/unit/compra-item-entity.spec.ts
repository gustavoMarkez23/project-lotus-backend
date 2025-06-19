import { CompraItemEntity, type CompraItemProps } from '@/domain/entities/module-estoque/compra-item.entity'
import { mockCompraItemProps } from '@/domain/mocks'
import { faker } from '@faker-js/faker'

jest.mock('@/domain/validators/compra-item-validator')
describe('CompraItemEntity', () => {
  let props: CompraItemProps
  let sut: CompraItemEntity
  beforeEach(() => {
    CompraItemEntity.validate = jest.fn()
    props = mockCompraItemProps({})
    sut = new CompraItemEntity(props)
  })
  test('Constructor method', () => {
    expect(CompraItemEntity.validate).toHaveBeenCalled()
    expect(sut.idProduto).toEqual(props.idProduto)
    expect(sut.quantidade).toEqual(props.quantidade)
    expect(sut.valorUnitario).toEqual(props.valorUnitario)
  })
  test('Getter of id field', () => {
    const props = { ...mockCompraItemProps({}), id: faker.number.int() }
    const sut = new CompraItemEntity(props)
    expect(sut.id).toBeDefined()
    expect(sut.id).toEqual(props.id)
    expect(typeof sut.id).toEqual('number')
  })
  test('Getter of id field should return null if not provided', () => {
    const sut = new CompraItemEntity(mockCompraItemProps({}))
    expect(sut.id).toBeNull()
  })
  test('Getter of idProduto field', () => {
    expect(sut.idProduto).toBeDefined()
    expect(sut.idProduto).toEqual(props.idProduto)
    expect(typeof sut.idProduto).toEqual('number')
  })
  test('Getter of quantidade field', () => {
    expect(sut.quantidade).toBeDefined()
    expect(sut.quantidade).toEqual(props.quantidade)
    expect(typeof sut.quantidade).toEqual('number')
  })
  test('Getter of valorUnitario field', () => {
    expect(sut.valorUnitario).toBeDefined()
    expect(sut.valorUnitario).toEqual(props.valorUnitario)
    expect(typeof sut.valorUnitario).toEqual('number')
  })
  test('Getter of valorTotal field', () => {
    expect(sut.valorTotal).toBeDefined()
    expect(sut.valorTotal).toEqual((props.quantidade * props.valorUnitario))
    expect(typeof sut.valorTotal).toEqual('number')
  })
})
