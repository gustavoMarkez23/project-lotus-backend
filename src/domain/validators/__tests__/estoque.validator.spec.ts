import { type EstoqueProps } from '@/domain/entities/module-estoque/estoque.entity'
import { mockEstoqueProps } from '@/domain/mocks/mocks-estoque'
import { EstoqueRules, type EstoqueValidator, EstoqueValidatorFactory } from '@/domain/validators/estoque.validator'

describe('EstoqueValidator', () => {
  let sut: EstoqueValidator
  let props: EstoqueProps
  beforeEach(() => {
    sut = EstoqueValidatorFactory()
    props = mockEstoqueProps({})
  })

  describe('idProduto field', () => {
    test('Should return error if idProduto is not provided', () => {
      const invalidProps = { ...props, idProduto: undefined as any }
      const isValid = sut.validate(invalidProps)
      expect(isValid).toBeFalsy()
      expect(sut.errors?.idProduto).toStrictEqual([
        'idProduto should not be empty',
        'idProduto must be a number conforming to the specified constraints'
      ])
    })

    test('Should return error if idProduto is not a number', () => {
      const isValid = sut.validate({ ...props, idProduto: 'invalid' as any })
      expect(isValid).toBeFalsy()
      expect(sut.errors?.idProduto).toStrictEqual([
        'idProduto must be a number conforming to the specified constraints'
      ])
    })
  })

  describe('idLocalEstoque field', () => {
    test('Should return error if idLocalEstoque is not provided', () => {
      const invalidProps = { ...props, idLocalEstoque: undefined as any }
      const isValid = sut.validate(invalidProps)
      expect(isValid).toBeFalsy()
      expect(sut.errors?.idLocalEstoque).toStrictEqual([
        'idLocalEstoque should not be empty',
        'idLocalEstoque must be a number conforming to the specified constraints'
      ])
    })

    test('Should return error if idLocalEstoque is not a number', () => {
      const isValid = sut.validate({ ...props, idLocalEstoque: 'invalid' as any })
      expect(isValid).toBeFalsy()
      expect(sut.errors?.idLocalEstoque).toStrictEqual([
        'idLocalEstoque must be a number conforming to the specified constraints'
      ])
    })
  })

  describe('quantidade field', () => {
    test('Should return error if quantidade is not provided', () => {
      const invalidProps = { ...props, quantidade: undefined as any }
      const isValid = sut.validate(invalidProps)
      expect(isValid).toBeFalsy()
      expect(sut.errors?.quantidade).toStrictEqual([
        'quantidade must be a positive number',
        'quantidade should not be empty',
        'quantidade must be a number conforming to the specified constraints'
      ])
    })

    test('Should return error if quantidade is not a number', () => {
      const isValid = sut.validate({ ...props, quantidade: 'invalid' as any })
      expect(isValid).toBeFalsy()
      expect(sut.errors?.quantidade).toStrictEqual([
        'quantidade must be a positive number',
        'quantidade must be a number conforming to the specified constraints'
      ])
    })
  })

  describe('active field', () => {
    test('Should return error if active is not a boolean', () => {
      const isValid = sut.validate({ ...props, active: 'invalid' as any })
      expect(isValid).toBeFalsy()
      expect(sut.errors?.active).toStrictEqual([
        'active must be a boolean value'
      ])
    })
  })

  describe('createdAt field', () => {
    test('Should return error if createdAt is not valid Date', () => {
      const isValid = sut.validate({ ...props, createdAt: 'invalid' as any })
      expect(isValid).toBeFalsy()
      expect(sut.errors?.createdAt).toStrictEqual([
        'createdAt must be a Date instance'
      ])
    })
  })

  describe('updatedAt field', () => {
    test('Should return error if updatedAt is not valid Date', () => {
      const isValid = sut.validate({ ...props, updatedAt: 'invalid' as any })
      expect(isValid).toBeFalsy()
      expect(sut.errors?.updatedAt).toStrictEqual([
        'updatedAt must be a Date instance'
      ])
    })
  })

  describe('deletedAt field', () => {
    test('Should return error if deletedAt is not valid Date', () => {
      const isValid = sut.validate({ ...props, deletedAt: 'invalid' as any })
      expect(isValid).toBeFalsy()
      expect(sut.errors?.deletedAt).toStrictEqual([
        'deletedAt must be a Date instance'
      ])
    })
  })

  test('Valid case for EstoqueValidator', () => {
    const isValid = sut.validate(props)
    expect(isValid).toBeTruthy()
    expect(sut.validatedData).toStrictEqual(new EstoqueRules(props))
  })
})
