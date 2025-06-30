import { type LancamentoEstoqueProps } from '@/domain/entities/module-estoque/lancamento-estoque.entity'
import { LancamentoEstoqueRules, type LancamentoEstoqueValidator, LancamentoEstoqueValidatorFactory } from '@/domain/validators/lancamento-estoque.validator'
import { mockLancamentoEstoqueProps } from '@/domain/mocks'

describe('LancamentoEstoqueValidator', () => {
  let sut: LancamentoEstoqueValidator
  let props: LancamentoEstoqueProps
  beforeEach(() => {
    sut = LancamentoEstoqueValidatorFactory()
    props = mockLancamentoEstoqueProps({})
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
  describe('quantidade field', () => {
    test('Should return error if quantidade is not provided', () => {
      const invalidProps = { ...props, quantidade: undefined as any }
      const isValid = sut.validate(invalidProps)
      expect(isValid).toBeFalsy()
      expect(sut.errors?.quantidade).toStrictEqual([
        'quantidade should not be empty',
        'quantidade must be a number conforming to the specified constraints'
      ])
    })

    test('Should return error if quantidade is not a number', () => {
      const isValid = sut.validate({ ...props, quantidade: 'invalid' as any })
      expect(isValid).toBeFalsy()
      expect(sut.errors?.quantidade).toStrictEqual([
        'quantidade must be a number conforming to the specified constraints'
      ])
    })
  })
  describe('origem field', () => {
    test('Should return error if no origem provided', () => {
      const isValid = sut.validate({ ...props, origem: null as any })
      expect(isValid).toBeFalsy()
      expect(sut.errors?.origem).toStrictEqual([
        'origem should not be empty',
        'origem must be one of the following values: ENTRADA, SAIDA, AJUSTE'
      ])
    })
    test('Should return error if origem is invalid', () => {
      const isValid = sut.validate({ ...props, origem: 'INVALID' as any })
      expect(isValid).toBeFalsy()
      expect(sut.errors?.origem).toStrictEqual([
        'origem must be one of the following values: ENTRADA, SAIDA, AJUSTE'
      ])
    })
  })
  describe('tipo field', () => {
    test('Should return error if no tipo provided', () => {
      const isValid = sut.validate({ ...props, tipo: null as any })
      expect(isValid).toBeFalsy()
      expect(sut.errors?.tipo).toStrictEqual([
        'tipo should not be empty',
        'tipo must be one of the following values: ENTRADA, SAIDA, AJUSTE, TRANSFERENCIA'
      ])
    })
    test('Should return error if tipo is invalid', () => {
      const isValid = sut.validate({ ...props, tipo: 'INVALID' as any })
      expect(isValid).toBeFalsy()
      expect(sut.errors?.tipo).toStrictEqual([
        'tipo must be one of the following values: ENTRADA, SAIDA, AJUSTE, TRANSFERENCIA'
      ])
    })
  })
  describe('idReferencia field', () => {
    test('Should return error if idReferencia is not a number', () => {
      const isValid = sut.validate({ ...props, idReferencia: 'invalid' as any })
      expect(isValid).toBeFalsy()
      expect(sut.errors?.idReferencia).toStrictEqual([
        'idReferencia must be a number conforming to the specified constraints'
      ])
    })
  })
  describe('observacao field', () => {
    test('Should return error if observacao is not string', () => {
      const isValid = sut.validate({ ...props, observacao: 10 as any })
      expect(isValid).toBeFalsy()
      expect(sut.errors?.observacao).toStrictEqual([
        'observacao must be a string',
        'observacao must be shorter than or equal to 50 characters'
      ])
    })
  })
  describe('data field', () => {
    test('Should return error if data is not valid Date', () => {
      const isValid = sut.validate({ ...props, data: 'invalid-date' as any })
      expect(isValid).toBeFalsy()
      expect(sut.errors?.data).toStrictEqual([
        'data must be a Date instance'
      ])
    })
  })
  test('Valid case for LancamentoEstoqueValidator', () => {
    const isValid = sut.validate(props)
    expect(isValid).toBeTruthy()
    expect(sut.validatedData).toStrictEqual(new LancamentoEstoqueRules(props))
  })
})

//   @IsNumber()
//   @IsOptional()
//     idReferencia?: number

//   @IsString()
//   @IsOptional()
//     observacao?: string

//   @IsDate()
//   @IsOptional()
//     data?: Date
