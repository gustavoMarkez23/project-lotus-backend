import { mockEstoqueProps } from '@/domain/mocks/mocks-estoque'
import { EstoqueEntity, type EstoqueProps } from '@/domain/entities/module-estoque/estoque.entity'
import { faker } from '@faker-js/faker'
import { InvalidOperationError } from '@/domain/errors/invalid-operation-error'

jest.mock('@/domain/validators/estoque.validator')

describe('EstoqueEntity', () => {
  let props: EstoqueProps
  let sut: EstoqueEntity

  beforeEach(() => {
    EstoqueEntity.validate = jest.fn()
    props = mockEstoqueProps({ deletedAt: faker.date.anytime(), updatedAt: faker.date.anytime() })
    sut = new EstoqueEntity(props)
  })

  test('Constructor should call validate and set defaults', () => {
    expect(EstoqueEntity.validate).toHaveBeenCalled()
    expect(sut.quantidade).toBe(props.quantidade)
    expect(sut.idLocalEstoque).toBe(props.idLocalEstoque)
    expect(sut.idProduto).toBe(props.idProduto)
    expect(sut.active).toBe(props.active)
    expect(sut.createdAt).toBeInstanceOf(Date)
    expect(sut.updatedAt).toBeInstanceOf(Date)
    expect(sut.deletedAt).toEqual(props.deletedAt)
  })

  describe('entrada method', () => {
    test('Should increase quantidade and update updatedAt', () => {
      const initialQuantidade = sut.quantidade
      const initialUpdatedAt = sut.updatedAt
      sut.entrada(5)

      expect(sut.quantidade).toBe(initialQuantidade + 5)
      expect(sut.updatedAt).not.toEqual(initialUpdatedAt)
    })

    test('Should throw InvalidOperationError if quantidade <= 0', () => {
      expect(() => { sut.entrada(0) }).toThrow(InvalidOperationError)
      expect(() => { sut.entrada(-10) }).toThrow(InvalidOperationError)
    })
  })

  describe('saida method', () => {
    test('Should decrease quantidade and update updatedAt', () => {
      const sut = new EstoqueEntity(mockEstoqueProps({ quantidade: 10 }))
      const initialUpdatedAt = sut.updatedAt
      sut.saida(5)

      expect(sut.quantidade).toBe(5)
      expect(sut.updatedAt).not.toEqual(initialUpdatedAt)
    })

    test('Should throw InvalidOperationError if quantidade <= 0', () => {
      expect(() => { sut.saida(0) }).toThrow(InvalidOperationError)
      expect(() => { sut.saida(-3) }).toThrow(InvalidOperationError)
    })

    test('Should throw InvalidOperationError if estoque insuficiente', () => {
      const outValue = sut.quantidade + 1
      expect(() => { sut.saida(outValue) }).toThrow(InvalidOperationError)
    })
  })

  describe('ajustar method', () => {
    test('Should set quantidade and update updatedAt', () => {
      const initialUpdatedAt = sut.updatedAt
      sut.ajustar(20)

      expect(sut.quantidade).toBe(20)
      expect(sut.updatedAt).not.toEqual(initialUpdatedAt)
    })

    test('Should throw InvalidOperationError if quantidade < 0', () => {
      expect(() => { sut.ajustar(-1) }).toThrow(InvalidOperationError)
    })
  })

  test('Should set createdAt and updatedAt to current date if not provided', () => {
    const mockPropsWithoutDates = { ...mockEstoqueProps({}), createdAt: undefined, updatedAt: undefined }
    const sut = new EstoqueEntity(mockPropsWithoutDates)

    expect(sut.createdAt).toBeDefined()
    expect(sut.createdAt).toBeInstanceOf(Date)
    expect(sut.updatedAt).toBeDefined()
    expect(sut.updatedAt).toBeInstanceOf(Date)
  })

  test('Getter of id field', () => {
    const props = { ...mockEstoqueProps({}), id: faker.number.int() }
    const sut = new EstoqueEntity(props)
    expect(sut.id).toBeDefined()
    expect(sut.id).toEqual(props.id)
    expect(typeof sut.id).toEqual('number')
  })

  test('Getter of id field should return null if not provided', () => {
    const sut = new EstoqueEntity(mockEstoqueProps({}))
    expect(sut.id).toBeNull()
  })

  test('Getter of idProduto field', () => {
    expect(sut.idProduto).toEqual(props.idProduto)
  })

  test('Getter of idLocalEstoque field', () => {
    expect(sut.idLocalEstoque).toEqual(props.idLocalEstoque)
  })

  test('Getter of quantidade field', () => {
    expect(sut.quantidade).toEqual(props.quantidade)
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
    const sut = new EstoqueEntity({ ...mockEstoqueProps({}), deletedAt: null })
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
    const sut = new EstoqueEntity({ ...mockEstoqueProps({}), active: null as any })
    expect(sut.active).toBeDefined()
    expect(sut.active).toEqual(true)
  })

  test('Should activate the NaturezaOperacaoEntity', () => {
    sut.activate()

    expect(sut.active).toBe(true)
    expect(sut.deletedAt).toBeNull()
  })

  test('Should inactivate the NaturezaOperacaoEntity', () => {
    sut.inactivate()

    expect(sut.active).toBe(false)
    expect(sut.deletedAt).toBeInstanceOf(Date)
  })
})
