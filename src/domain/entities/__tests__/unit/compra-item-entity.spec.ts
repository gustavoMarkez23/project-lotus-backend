import { CompraItemEntity, type CompraItemProps } from '@/domain/entities/module-estoque/compra-item.entity'
import { InvalidOperationError } from '@/domain/errors/invalid-operation-error'
import { mockCompraItemProps } from '@/domain/mocks'
import { faker } from '@faker-js/faker'

jest.mock('@/domain/validators/compra-item-validator')
describe('CompraItemEntity', () => {
  let props: CompraItemProps
  let sut: CompraItemEntity
  beforeEach(() => {
    CompraItemEntity.validate = jest.fn()
    props = mockCompraItemProps({ deletedAt: faker.date.anytime() })
    sut = new CompraItemEntity(props)
  })
  test('Constructor method', () => {
    expect(CompraItemEntity.validate).toHaveBeenCalled()
    expect(sut.idProduto).toEqual(props.idProduto)
    expect(sut.quantidade).toEqual(props.quantidade)
    expect(sut.valorUnitario).toEqual(props.valorUnitario)
  })
  describe('update()', () => {
    test('Should throw if quantidade is not valid value', () => {
      expect(() => { sut.update(-1, props.valorUnitario) }).toThrow(InvalidOperationError)
      expect(() => { sut.update(-1, props.valorUnitario) }).toThrow('Quantidade deve ser maior que zero')
    })
    test('Should throw if valorUnitario is not valid value', () => {
      expect(() => { sut.update(props.quantidade, -1) }).toThrow(InvalidOperationError)
      expect(() => { sut.update(props.quantidade, -1) }).toThrow('Valor deve ser maior que zero')
    })
    test('Should update item', () => {
      const { quantidade: newQtd, valorUnitario: newValue } = mockCompraItemProps({})
      sut.update(newQtd, newValue)
      expect(sut.quantidade).toBe(newQtd)
      expect(sut.valorUnitario).toBe(newValue)
      expect(sut.valorTotal).toBe((newQtd * newValue))
    })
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
  test('Getter of deletedAt field', () => {
    expect(sut.deletedAt).toBeDefined()
    expect(sut.deletedAt).toEqual(props.deletedAt)
    expect(sut.deletedAt).toBeInstanceOf(Date)
  })

  test('Getter of deletedAt field should return null if not provided', () => {
    const sut = new CompraItemEntity({ ...mockCompraItemProps({}), deletedAt: null })
    expect(sut.deletedAt).toBeDefined()
    expect(sut.deletedAt).toEqual(null)
  })
})
