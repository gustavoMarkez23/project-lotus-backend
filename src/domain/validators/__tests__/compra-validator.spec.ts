import { type CompraProps } from '@/domain/entities/module-estoque/compra.entity'
import { CompraRules, type CompraValidator, CompraValidatorFactory } from '@/domain/validators/compra-validator'
import { mockCompraProps } from '@/domain/mocks/mocks-compra'
import { CompraItemEntity } from '@/domain/entities/module-estoque/compra-item.entity'

describe('CompraValidator', () => {
  let sut: CompraValidator
  let props: CompraProps

  beforeEach(() => {
    sut = CompraValidatorFactory()
    props = mockCompraProps({})
  })

  describe('idNaturezaOperacao field', () => {
    test('Should return error if no idNaturezaOperacao provided', () => {
      const isValid = sut.validate({ ...props, idNaturezaOperacao: null as any })
      expect(isValid).toBeFalsy()
      expect(sut.errors?.idNaturezaOperacao).toStrictEqual([
        'idNaturezaOperacao should not be empty',
        'idNaturezaOperacao must be a number conforming to the specified constraints'
      ])
    })
    test('Should return error if idNaturezaOperacao is not a number', () => {
      const isValid = sut.validate({ ...props, idNaturezaOperacao: 'abc' as any })
      expect(isValid).toBeFalsy()
      expect(sut.errors?.idNaturezaOperacao).toStrictEqual([
        'idNaturezaOperacao must be a number conforming to the specified constraints'
      ])
    })
  })
  describe('dataCompra field', () => {
    test('Should return error if no dataCompra provided', () => {
      const isValid = sut.validate({ ...props, dataCompra: null as any })
      expect(isValid).toBeFalsy()
      expect(sut.errors?.dataCompra).toStrictEqual([
        'dataCompra should not be empty',
        'dataCompra must be a Date instance'
      ])
    })
    test('Should return error if dataCompra is not a valid date', () => {
      const isValid = sut.validate({ ...props, dataCompra: 'invalid-date' as any })
      expect(isValid).toBeFalsy()
      expect(sut.errors?.dataCompra).toStrictEqual([
        'dataCompra must be a Date instance'
      ])
    })
  })
  describe('situacao field', () => {
    test('Should return error if no situacao provided', () => {
      const isValid = sut.validate({ ...props, situacao: null as any })
      expect(isValid).toBeFalsy()
      expect(sut.errors?.situacao).toStrictEqual([
        'situacao should not be empty',
        'situacao must be one of the following values: ORCAMENTO, FINALIZADA, CANCELADA'
      ])
    })
    test('Should return error if situacao is invalid', () => {
      const isValid = sut.validate({ ...props, situacao: 'INVALID' as any })
      expect(isValid).toBeFalsy()
      expect(sut.errors?.situacao).toStrictEqual([
        'situacao must be one of the following values: ORCAMENTO, FINALIZADA, CANCELADA'
      ])
    })
  })
  describe('metodoPagamento field', () => {
    test('Should return error if no metodoPagamento provided', () => {
      const isValid = sut.validate({ ...props, metodoPagamento: null as any })
      expect(isValid).toBeFalsy()
      expect(sut.errors?.metodoPagamento).toStrictEqual([
        'metodoPagamento should not be empty',
        'metodoPagamento must be one of the following values: VISTA, PRAZO'
      ])
    })
    test('Should return error if metodoPagamento is invalid', () => {
      const isValid = sut.validate({ ...props, metodoPagamento: 'INVALID' as any })
      expect(isValid).toBeFalsy()
      expect(sut.errors?.metodoPagamento).toStrictEqual([
        'metodoPagamento must be one of the following values: VISTA, PRAZO'
      ])
    })
  })
  describe('valorDesconto field', () => {
    test('Should return error if valorDesconto is not a valid date', () => {
      const isValid = sut.validate({ ...props, valorDesconto: 'invalid-date' as any })
      expect(isValid).toBeFalsy()
      expect(sut.errors?.valorDesconto).toStrictEqual([
        'valorDesconto must not be less than 0',
        'valorDesconto must be a number conforming to the specified constraints'
      ])
    })
    test('Should return error if valorDesconto is negative', () => {
      const isValid = sut.validate({ ...props, valorDesconto: -10 })
      expect(isValid).toBeFalsy()
      expect(sut.errors?.valorDesconto).toStrictEqual([
        'valorDesconto must not be less than 0'
      ])
    })
  })
  describe('valorFrete field', () => {
    test('Should return error if valorFrete is not a valid date', () => {
      const isValid = sut.validate({ ...props, valorFrete: 'invalid-date' as any })
      expect(isValid).toBeFalsy()
      expect(sut.errors?.valorFrete).toStrictEqual([
        'valorFrete must not be less than 0',
        'valorFrete must be a number conforming to the specified constraints'
      ])
    })
    test('Should return error if valorFrete is negative', () => {
      const isValid = sut.validate({ ...props, valorFrete: -10 })
      expect(isValid).toBeFalsy()
      expect(sut.errors?.valorFrete).toStrictEqual([
        'valorFrete must not be less than 0'
      ])
    })
  })
  describe('valorOutrasDespesas field', () => {
    test('Should return error if valorOutrasDespesas is not a valid date', () => {
      const isValid = sut.validate({ ...props, valorOutrasDespesas: 'invalid-date' as any })
      expect(isValid).toBeFalsy()
      expect(sut.errors?.valorOutrasDespesas).toStrictEqual([
        'valorOutrasDespesas must not be less than 0',
        'valorOutrasDespesas must be a number conforming to the specified constraints'
      ])
    })
    test('Should return error if valorOutrasDespesas is negative', () => {
      const isValid = sut.validate({ ...props, valorOutrasDespesas: -10 })
      expect(isValid).toBeFalsy()
      expect(sut.errors?.valorOutrasDespesas).toStrictEqual([
        'valorOutrasDespesas must not be less than 0'
      ])
    })
  })
  describe('active', () => {
    test('Should return error if active is not boolean', () => {
      const isValid = sut.validate({ ...props, active: 10 as any })
      expect(isValid).toBeFalsy()
      expect(sut.errors?.active).toStrictEqual([
        'active must be a boolean value'
      ])
    })
  })
  describe('createdAt', () => {
    test('Should return error if createdAt is not valid Date', () => {
      const isValid = sut.validate({ ...props, createdAt: 'invalid-date' as any })
      expect(isValid).toBeFalsy()
      expect(sut.errors?.createdAt).toStrictEqual([
        'createdAt must be a Date instance'
      ])
    })
  })
  describe('updatedAt', () => {
    test('Should return error if updatedAt is not valid Date', () => {
      const isValid = sut.validate({ ...props, updatedAt: 'invalid-date' as any })
      expect(isValid).toBeFalsy()
      expect(sut.errors?.updatedAt).toStrictEqual([
        'updatedAt must be a Date instance'
      ])
    })
  })
  describe('deletedAt', () => {
    test('Should return error if deletedAt is not valid Date', () => {
      const isValid = sut.validate({ ...props, deletedAt: 'invalid-date' as any })
      expect(isValid).toBeFalsy()
      expect(sut.errors?.deletedAt).toStrictEqual([
        'deletedAt must be a Date instance'
      ])
    })
  })
  test('Valid case for compra ValidatorClass', () => {
    const isValid = sut.validate(props)
    expect(isValid).toBeTruthy()
    expect(sut.validatedData).toStrictEqual(new CompraRules(props))
  })
  test('Should accept itens as array of CompraItemEntity', () => {
    const itens = [
      new CompraItemEntity({ idProduto: 1, quantidade: 2, valorUnitario: 10 }),
      new CompraItemEntity({ idProduto: 2, quantidade: 1, valorUnitario: 20 })
    ]

    const isValid = sut.validate({ ...props, itens })

    expect(isValid).toBeTruthy()
    expect(sut.validatedData?.itens).toHaveLength(2)
    expect(sut.validatedData?.itens?.[0]).toBeInstanceOf(CompraItemEntity)
    expect(sut.validatedData?.itens?.[1]).toBeInstanceOf(CompraItemEntity)
  })
})
