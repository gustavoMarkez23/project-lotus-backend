import { type CompraItemProps } from '@/domain/entities/module-estoque/compra-item.entity'
import { CompraItemRules, type CompraItemValidator, CompraItemValidatorFactory } from '@/domain/validators/compra-item-validator'

describe('CompraItemValidator', () => {
  let sut: CompraItemValidator
  let props: CompraItemProps

  beforeEach(() => {
    sut = CompraItemValidatorFactory()
    props = {
      idProduto: 1,
      quantidade: 5,
      valorUnitario: 10
    }
  })

  describe('idProduto field', () => {
    test('Should return error if idProduto is not provided', () => {
      const isValid = sut.validate({ ...props, idProduto: null as any })
      expect(isValid).toBeFalsy()
      expect(sut.errors?.idProduto).toStrictEqual([
        'idProduto must be a number conforming to the specified constraints',
        'idProduto should not be empty'
      ])
    })

    test('Should return error if idProduto is not a number', () => {
      const isValid = sut.validate({ ...props, idProduto: 'abc' as any })
      expect(isValid).toBeFalsy()
      expect(sut.errors?.idProduto).toStrictEqual([
        'idProduto must be a number conforming to the specified constraints'
      ])
    })
  })

  describe('quantidade field', () => {
    test('Should return error if quantidade is less than 1', () => {
      const isValid = sut.validate({ ...props, quantidade: 0 })
      expect(isValid).toBeFalsy()
      expect(sut.errors?.quantidade).toStrictEqual([
        'quantidade deve ser no mínimo 1'
      ])
    })

    test('Should return error if quantidade is not a number', () => {
      const isValid = sut.validate({ ...props, quantidade: 'abc' as any })
      expect(isValid).toBeFalsy()
      expect(sut.errors?.quantidade).toStrictEqual([
        'quantidade deve ser no mínimo 1',
        'quantidade must be a number conforming to the specified constraints'
      ])
    })
  })

  describe('valorUnitario field', () => {
    test('Should return error if valorUnitario is negative', () => {
      const isValid = sut.validate({ ...props, valorUnitario: -10 })
      expect(isValid).toBeFalsy()
      expect(sut.errors?.valorUnitario).toStrictEqual([
        'valorUnitario não pode ser negativo'
      ])
    })

    test('Should return error if valorUnitario is not a number', () => {
      const isValid = sut.validate({ ...props, valorUnitario: 'abc' as any })
      expect(isValid).toBeFalsy()
      expect(sut.errors?.valorUnitario).toStrictEqual([
        'valorUnitario não pode ser negativo',
        'valorUnitario must be a number conforming to the specified constraints'
      ])
    })
  })

  test('Valid case for CompraItemValidator', () => {
    const isValid = sut.validate(props)
    expect(isValid).toBeTruthy()
    expect(sut.validatedData).toStrictEqual(new CompraItemRules(props))
  })
})
