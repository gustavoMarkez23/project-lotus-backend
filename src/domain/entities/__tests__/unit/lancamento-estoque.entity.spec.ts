import { mockLancamentoEstoqueProps } from '@/domain/mocks'
import { LancamentoEstoqueEntity, type LancamentoEstoqueProps } from '@/domain/entities/module-estoque/lancamento-estoque.entity'
import { faker } from '@faker-js/faker'

jest.mock('@/domain/validators/lancamento-estoque.validator')

describe('LancamentoEstoqueEntity', () => {
  let props: LancamentoEstoqueProps
  let sut: LancamentoEstoqueEntity

  beforeEach(() => {
    LancamentoEstoqueEntity.validate = jest.fn()
    props = mockLancamentoEstoqueProps({})
    sut = new LancamentoEstoqueEntity(props)
  })
  test('Constructor should call validate and set defaults if needed', () => {
    expect(LancamentoEstoqueEntity.validate).toHaveBeenCalledWith(props)
    expect(sut.data).toEqual(props.data)
    expect(sut.observacao).toEqual(props.observacao)
    expect(sut.idReferencia).toEqual(props.idReferencia)
  })

  test('Should set default values when data, observacao and idReferencia are not provided', () => {
    const mockPropsWithoutOptional = { ...mockLancamentoEstoqueProps({}), data: undefined, observacao: undefined, idReferencia: undefined }
    const sut = new LancamentoEstoqueEntity(mockPropsWithoutOptional)

    expect(sut.data).toBeInstanceOf(Date)
    expect(sut.observacao).toEqual('')
    expect(sut.idReferencia).toBeNull()
  })

  test('Getter of id field with value', () => {
    const props = mockLancamentoEstoqueProps({ id: faker.number.int() })
    const sut = new LancamentoEstoqueEntity(props)
    expect(sut.id).toEqual(props.id)
    expect(typeof sut.id).toBe('number')
  })

  test('Getter of id field should return null if not provided', () => {
    const sut = new LancamentoEstoqueEntity({ ...mockLancamentoEstoqueProps({}), id: undefined })
    expect(sut.id).toBeNull()
  })

  test('Getter of idProduto', () => {
    expect(sut.idProduto).toEqual(props.idProduto)
    expect(typeof sut.idProduto).toBe('number')
  })

  test('Getter of idLocalEstoque', () => {
    expect(sut.idLocalEstoque).toEqual(props.idLocalEstoque)
    expect(typeof sut.idLocalEstoque).toBe('number')
  })

  test('Getter of quantidade', () => {
    expect(sut.quantidade).toEqual(props.quantidade)
    expect(typeof sut.quantidade).toBe('number')
  })

  test('Getter of data', () => {
    expect(sut.data).toEqual(props.data)
    expect(sut.data).toBeInstanceOf(Date)
  })

  test('Getter of observacao', () => {
    expect(sut.observacao).toEqual(props.observacao)
    expect(typeof sut.observacao).toBe('string')
  })

  test('Getter of idReferencia', () => {
    expect(sut.idReferencia).toEqual(props.idReferencia)
    if (props.idReferencia !== null) {
      expect(typeof sut.idReferencia).toBe('number')
    }
  })

  test('Getter of tipo', () => {
    expect(sut.tipo).toEqual(props.tipo)
  })

  test('Getter of origem', () => {
    expect(sut.origem).toEqual(props.origem)
  })
})
