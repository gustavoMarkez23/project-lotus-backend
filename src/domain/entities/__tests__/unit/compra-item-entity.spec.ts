import { CompraItemEntity, type CompraItemProps } from '@/domain/entities/module-estoque/compra-item.entity'
import { mockCompraItemProps } from '@/domain/mocks'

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
})
