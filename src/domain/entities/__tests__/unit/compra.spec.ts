import { mockCompraProps } from '@/domain/mocks'
import { CompraEntity, type CompraProps } from '@/domain/entities/module-estoque/compra.entity'
import { faker } from '@faker-js/faker'

jest.mock('@/domain/validators/compra-validator')
describe('CompraEntity', () => {
  let props: CompraProps
  let sut: CompraEntity
  beforeEach(() => {
    CompraEntity.validate = jest.fn()
    props = mockCompraProps({ deletedAt: faker.date.anytime(), updatedAt: faker.date.anytime() })
    sut = new CompraEntity(props)
  })
  test('Constructor method', () => {
    expect(CompraEntity.validate).toHaveBeenCalled()
    expect(sut.idNaturezaOperacao).toEqual(props.idNaturezaOperacao)
    expect(sut.dataCompra).toEqual(props.dataCompra)
    expect(sut.situacao).toEqual(props.situacao)
    expect(sut.metodoPagamento).toEqual(props.metodoPagamento)
    expect(sut.valorDesconto).toEqual(props.valorDesconto)
    expect(sut.valorFrete).toEqual(props.valorFrete)
    expect(sut.valorOutrasDespesas).toEqual(props.valorOutrasDespesas)
    expect(sut.createdAt).toEqual(props.createdAt)
    expect(sut.createdAt).toBeInstanceOf(Date)
    expect(sut.deletedAt).toEqual(props.deletedAt)
    expect(sut.deletedAt).toBeInstanceOf(Date)
    expect(sut.updatedAt).toEqual(props.updatedAt)
    expect(sut.updatedAt).toBeInstanceOf(Date)
    expect(sut.active).toEqual(props.active)
  })
})
