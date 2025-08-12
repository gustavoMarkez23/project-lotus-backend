import { mockCompraItemEntity, mockCompraItemProps, mockCompraProps } from '@/domain/mocks'
import { CompraEntity, type CompraProps } from '@/domain/entities/module-estoque/compra.entity'
import { faker } from '@faker-js/faker'
import { SituacaoCompra } from '@/domain/enums/situacao-compra.enum'
import { NotFoundError } from '@/domain/errors/not-found-error'
import { InvalidOperationError } from '@/domain/errors/invalid-operation-error'
import { CompraItemEntity } from '@/domain/entities/module-estoque/compra-item.entity'
import { MetodoPagamento } from '@/domain/enums/metodo-pagamento.enum'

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
    expect(sut.itens).toEqual(props.itens)
    expect(sut.createdAt).toEqual(props.createdAt)
    expect(sut.createdAt).toBeInstanceOf(Date)
    expect(sut.deletedAt).toEqual(props.deletedAt)
    expect(sut.deletedAt).toBeInstanceOf(Date)
    expect(sut.updatedAt).toEqual(props.updatedAt)
    expect(sut.updatedAt).toBeInstanceOf(Date)
    expect(sut.active).toEqual(props.active)
    expect(sut.motivoCancelamento).toEqual(props.motivoCancelamento)
  })

  describe('addItem()', () => {
    test('Should create a new item', () => {
      const sut = new CompraEntity({ ...mockCompraProps({}), itens: [] })
      for (let i = 0; i < 2; i++) { sut.addItem(faker.number.int(), faker.number.int(), faker.number.int()) }

      expect(sut.itens).toHaveLength(2)
    })
    test('Should throw error if SituacaoCompra is not equal ORCAMENTO', () => {
      const sut = new CompraEntity({ ...mockCompraProps({ situacao: SituacaoCompra.CANCELADA }) })
      expect(() => sut.addItem(faker.number.int(), faker.number.int(), faker.number.int())).toThrow(new InvalidOperationError('Somente compras em orçamento podem ser modificadas'))
    })
  })

  describe('removeItem()', () => {
    test('Should remove item correctly', () => {
      const itens = [
        new CompraItemEntity(mockCompraItemProps({ id: faker.number.int() })),
        new CompraItemEntity(mockCompraItemProps({ id: faker.number.int() })),
        new CompraItemEntity(mockCompraItemProps({ id: faker.number.int() }))
      ]
      const sut = new CompraEntity({ ...mockCompraProps({}), itens })
      sut.removeItem(itens[0].id)
      expect(sut.itens).toHaveLength(3)
      expect(sut.itens[0].deletedAt).not.toBeNull()
      expect(sut.itens[1].deletedAt).toBeNull()
      expect(sut.itens[2].deletedAt).toBeNull()
    })
  })

  describe('updateItem()', () => {
    test('Should throw if item does exists', () => {
      const sut = new CompraEntity({ ...mockCompraProps({}), itens: [] })
      const mockId = faker.number.int()

      expect(() => sut.updateItem(mockId, 1, 1)).toThrow(NotFoundError)
      expect(() => sut.updateItem(mockId, 1, 1)).toThrow(`Item with ID ${mockId} not found`)
    })

    test('Should update item', () => {
      const item = new CompraItemEntity(mockCompraItemProps({ id: faker.number.int() }))
      const sut = new CompraEntity({ ...mockCompraProps({}), itens: [item] })
      sut.updateItem(Number(item.id), 5, 20)
      const updatedItens = sut.itens
      expect(updatedItens[0].quantidade).toBe(5)
      expect(updatedItens[0].valorUnitario).toBe(20)
    })
  })

  describe('finalizar()', () => {
    test('Should throw if SituacaoCompra is CANCELADA', () => {
      const sut = new CompraEntity(mockCompraProps({ situacao: SituacaoCompra.CANCELADA }))
      expect(() => { sut.finalizar() }).toThrow(InvalidOperationError)
      expect(() => { sut.finalizar() }).toThrow('Somente compras em orçamento podem ser finalizadas')
    })
    test('Should throw if compra has no itens', () => {
      const sut = new CompraEntity(mockCompraProps({ itens: [], situacao: SituacaoCompra.ORCAMENTO }))
      expect(() => { sut.finalizar() }).toThrow(InvalidOperationError)
      expect(() => { sut.finalizar() }).toThrow('Não é possível finalizar compras sem itens')
    })
    test('Should throw if compra values is 0', () => {
      const itens = [new CompraItemEntity(mockCompraItemProps({ quantidade: 1, valorUnitario: 10 }))]
      const sut = new CompraEntity(mockCompraProps({ itens, valorDesconto: 10, valorFrete: 0, valorOutrasDespesas: 0, situacao: SituacaoCompra.ORCAMENTO }))
      expect(() => { sut.finalizar() }).toThrow(InvalidOperationError)
      expect(() => { sut.finalizar() }).toThrow('O valor total da compra deve ser maior que zero para finalizar.')
    })
    test('Should finalize compra correctly when valid', () => {
      const sut = new CompraEntity(mockCompraProps({ situacao: SituacaoCompra.ORCAMENTO }))

      sut.finalizar()
      expect(sut.situacao).toBe(SituacaoCompra.FINALIZADA)
      expect(sut.updatedAt).toBeInstanceOf(Date)
    })
  })

  describe('cancelar()', () => {
    test('Should throw if SituacaoCompra is CANCELADA', () => {
      const sut = new CompraEntity(mockCompraProps({ situacao: SituacaoCompra.FINALIZADA }))
      expect(() => { sut.cancelar() }).toThrow(InvalidOperationError)
      expect(() => { sut.cancelar() }).toThrow('Somente compras em orçamento podem ser canceladas')
    })
    test('Should cancel compra correctly when valid', () => {
      const sut = new CompraEntity(mockCompraProps({ situacao: SituacaoCompra.ORCAMENTO }))
      sut.cancelar()
      expect(sut.situacao).toBe(SituacaoCompra.CANCELADA)
      expect(sut.updatedAt).toBeInstanceOf(Date)
    })
  })

  test('Should set createdAt and updatedAt to current date if not provided', () => {
    const mockPropsWithoutDates = { ...mockCompraProps({}), createdAt: undefined, updatedAt: undefined }
    const sut = new CompraEntity(mockPropsWithoutDates)

    expect(sut.createdAt).toBeDefined()
    expect(sut.createdAt).toBeInstanceOf(Date)
    expect(sut.updatedAt).toBeDefined()
    expect(sut.updatedAt).toBeInstanceOf(Date)
  })

  test('Getter of id field', () => {
    const props = { ...mockCompraProps({}), id: faker.number.int() }
    const sut = new CompraEntity(props)
    expect(sut.id).toBeDefined()
    expect(sut.id).toEqual(props.id)
    expect(typeof sut.id).toEqual('number')
  })

  test('Getter of valorProdutos should return 0 if itens not provided', () => {
    const sut = new CompraEntity(mockCompraProps({ itens: [] }))
    expect(sut.valorProdutos).toBe(0)
  })

  test('Getter of valorProdutos', () => {
    const itens = [
      new CompraItemEntity(mockCompraItemProps({ quantidade: 1, valorUnitario: 1 })),
      new CompraItemEntity(mockCompraItemProps({ quantidade: 1, valorUnitario: 2 }))
    ]
    const sut = new CompraEntity(mockCompraProps({ itens }))
    expect(sut.valorProdutos).toEqual(3)
  })

  test('Getter of id field should return null if not provided', () => {
    const sut = new CompraEntity(mockCompraProps({}))
    expect(sut.id).toBeNull()
  })

  test('Getter of idNaturezaOperacao field', () => {
    const props = { ...mockCompraProps({}), idNaturezaOperacao: faker.number.int() }
    const sut = new CompraEntity(props)
    expect(sut.idNaturezaOperacao).toBeDefined()
    expect(sut.idNaturezaOperacao).toEqual(props.idNaturezaOperacao)
    expect(typeof sut.idNaturezaOperacao).toEqual('number')
  })

  test('Getter of dataCompra field', () => {
    expect(sut.dataCompra).toBeDefined()
    expect(sut.dataCompra).toEqual(props.dataCompra)
    expect(sut.dataCompra).toBeInstanceOf(Date)
  })

  test('Getter of situacao field should return ORCAMENTO if not provided', () => {
    const sut = new CompraEntity({ ...mockCompraProps({}), situacao: null as any })
    expect(sut.situacao).toEqual(SituacaoCompra.ORCAMENTO)
  })

  test('Getter of situacao field', () => {
    expect(sut.situacao).toBeDefined()
    expect(sut.situacao).toEqual(props.situacao)
    expect(typeof sut.situacao).toEqual('string')
  })

  test('Getter of metodoPagamento field', () => {
    expect(sut.metodoPagamento).toBeDefined()
    expect(sut.metodoPagamento).toEqual(props.metodoPagamento)
    expect(typeof sut.metodoPagamento).toEqual('string')
  })

  test('Getter of valorDesconto field should return 0 if not provided', () => {
    const sut = new CompraEntity({ ...mockCompraProps({}), valorDesconto: null })
    expect(sut.valorDesconto).toEqual(0)
  })

  test('Getter of valorDesconto field', () => {
    const props = { ...mockCompraProps({}), valorDesconto: faker.number.float({ min: 0, max: 100, fractionDigits: 2 }) }
    const sut = new CompraEntity(props)
    expect(sut.valorDesconto).toBeDefined()
    expect(sut.valorDesconto).toEqual(props.valorDesconto)
    expect(typeof sut.valorDesconto).toEqual('number')
  })

  test('Getter of valorFrete field should return 0 if not provided', () => {
    const sut = new CompraEntity({ ...mockCompraProps({}), valorFrete: null })
    expect(sut.valorFrete).toEqual(0)
  })

  test('Getter of valorFrete field', () => {
    const props = { ...mockCompraProps({}), valorFrete: faker.number.float({ min: 0, max: 100, fractionDigits: 2 }) }
    const sut = new CompraEntity(props)
    expect(sut.valorFrete).toBeDefined()
    expect(sut.valorFrete).toEqual(props.valorFrete)
    expect(typeof sut.valorFrete).toEqual('number')
  })

  test('Getter of valorOutrasDespesas field should return 0 if not provided', () => {
    const sut = new CompraEntity({ ...mockCompraProps({}), valorOutrasDespesas: null })
    expect(sut.valorOutrasDespesas).toEqual(0)
  })

  test('Getter of valorOutrasDespesas field', () => {
    const props = { ...mockCompraProps({}), valorOutrasDespesas: faker.number.float({ min: 0, max: 100, fractionDigits: 2 }) }
    const sut = new CompraEntity(props)
    expect(sut.valorOutrasDespesas).toBeDefined()
    expect(sut.valorOutrasDespesas).toEqual(props.valorOutrasDespesas)
    expect(typeof sut.valorOutrasDespesas).toEqual('number')
  })

  test('Getter of itens field', () => {
    const props = { ...mockCompraProps({}), itens: [mockCompraItemEntity(), mockCompraItemEntity()] }
    const sut = new CompraEntity(props)
    expect(sut.itens).toBeDefined()
    expect(sut.itens).toEqual(props.itens)
    expect(sut.itens.length).toBe(2)
  })

  test('Getter of itens field should return empty array if not provided', () => {
    const sut = new CompraEntity({ ...mockCompraProps({}), itens: null as any })
    expect(sut.itens.length).toEqual(0)
  })

  test('Getter of createdAt field', () => {
    expect(sut.createdAt).toBeDefined()
    expect(sut.createdAt).toEqual(props.createdAt)
    expect(sut.createdAt).toBeInstanceOf(Date)
  })

  test('Getter of deletedAt field', () => {
    expect(sut.deletedAt).toBeDefined()
    expect(sut.deletedAt).toEqual(props.deletedAt)
    expect(sut.deletedAt).toBeInstanceOf(Date)
  })

  test('Getter of deletedAt field should return null if not provided', () => {
    const sut = new CompraEntity({ ...mockCompraProps({}), deletedAt: null })
    expect(sut.deletedAt).toBeNull()
  })

  test('Getter of updatedAt field', () => {
    expect(sut.updatedAt).toBeDefined()
    expect(sut.updatedAt).toEqual(props.updatedAt)
    expect(sut.updatedAt).toBeInstanceOf(Date)
  })

  test('Getter of active field', () => {
    expect(sut.active).toBeDefined()
    expect(sut.active).toEqual(props.active)
    expect(typeof sut.active).toEqual('boolean')
  })

  test('Getter of active field should return true if not provided', () => {
    const sut = new CompraEntity({ ...mockCompraProps({}), active: null as any })
    expect(sut.active).toBeDefined()
    expect(sut.active).toEqual(true)
  })

  test('Should activate the GrupoEntity', () => {
    sut.activate()

    expect(sut.active).toBe(true)
    expect(sut.deletedAt).toBeNull()
  })

  test('Should inactive the GrupoEntity', () => {
    sut.inactivate()

    expect(sut.active).toBe(false)
    expect(sut.deletedAt).toBeInstanceOf(Date)
  })

  test('Getter of motivoCancelamento field should return null if not provided', () => {
    const sut = new CompraEntity({ ...mockCompraProps({}), motivoCancelamento: null })
    expect(sut.motivoCancelamento).toEqual(null)
  })

  test('Getter of motivoCancelamento field', () => {
    const props = { ...mockCompraProps({}), motivoCancelamento: faker.word.words() }
    const sut = new CompraEntity(props)
    expect(sut.motivoCancelamento).toBeDefined()
    expect(sut.motivoCancelamento).toEqual(props.motivoCancelamento)
    expect(typeof sut.motivoCancelamento).toEqual('string')
  })

  test('Should update the metodoPagamento and updatedAt values', () => {
    const initialUpdatedAt = sut.updatedAt
    sut.update({ metodoPagamento: MetodoPagamento.PRAZO })

    expect(sut.metodoPagamento).toBe(MetodoPagamento.PRAZO)
    expect(sut.updatedAt).not.toBe(initialUpdatedAt)
  })
})
