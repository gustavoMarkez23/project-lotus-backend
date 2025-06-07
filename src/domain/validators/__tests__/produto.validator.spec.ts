import { type ProdutoProps } from '@/domain/entities/module-common/produto.entity'
import { mockProdutoProps } from '@/domain/mocks/mocks-produto'
import { type ProdutoValidator, ProdutoValidatorFactory } from '@/domain/validators/produto.validator'

describe('ProdutoValidator', () => {
  let sut: ProdutoValidator
  let props: ProdutoProps
  beforeEach(() => {
    sut = ProdutoValidatorFactory()
    props = mockProdutoProps({})
  })
  describe('descricao field', () => {
    test('Should return error if no descricao provided', () => {
      const isValid = sut.validate({ ...props, descricao: '' })
      expect(isValid).toBeFalsy()
      expect(sut.errors?.descricao).toStrictEqual([
        'descricao should not be empty'
      ])
    })
    test('Should return error if descricao is not string', () => {
      const isValid = sut.validate({ ...props, descricao: 10 as any })
      expect(isValid).toBeFalsy()
      expect(sut.errors?.descricao).toStrictEqual([
        'descricao must be a string',
        'descricao must be shorter than or equal to 30 characters'
      ])
    })
    test('Should return error if descricao is more than 30 caracterer', () => {
      const isValid = sut.validate({ ...props, descricao: 'a'.repeat(31) })
      expect(isValid).toBeFalsy()
      expect(sut.errors?.descricao).toStrictEqual([
        'descricao must be shorter than or equal to 30 characters'
      ])
    })
  })
  describe('valorVendaVista', () => {
    test('Should return error if no valorVendaVista provided', () => {
      const isValid = sut.validate({ ...props, valorVendaVista: '' as any })
      expect(isValid).toBeFalsy()
      expect(sut.errors?.valorVendaVista).toStrictEqual([
        'valorVendaVista must not be less than 0',
        'valorVendaVista should not be empty',
        'valorVendaVista must be a number conforming to the specified constraints'
      ])
    })
    test('Should return error if valorVendaVista is null', () => {
      const isValid = sut.validate({ ...props, valorVendaVista: null as any })
      expect(isValid).toBeFalsy()
      expect(sut.errors?.valorVendaVista).toStrictEqual([
        'valorVendaVista must not be less than 0',
        'valorVendaVista should not be empty',
        'valorVendaVista must be a number conforming to the specified constraints'
      ])
    })
    test('Should return error if valorVendaVista must not be less than 0', () => {
      const isValid = sut.validate({ ...props, valorVendaVista: -1 })
      expect(isValid).toBeFalsy()
      expect(sut.errors?.valorVendaVista).toStrictEqual([
        'valorVendaVista must not be less than 0'
      ])
    })
  })
  describe('valorVendaPrazo', () => {
    test('Should return error if no valorVendaPrazo provided', () => {
      const isValid = sut.validate({ ...props, valorVendaPrazo: '' as any })
      expect(isValid).toBeFalsy()
      expect(sut.errors?.valorVendaPrazo).toStrictEqual([
        'valorVendaPrazo must not be less than 0',
        'valorVendaPrazo should not be empty',
        'valorVendaPrazo must be a number conforming to the specified constraints'
      ])
    })
    test('Should return error if valorVendaPrazo is null', () => {
      const isValid = sut.validate({ ...props, valorVendaPrazo: null as any })
      expect(isValid).toBeFalsy()
      expect(sut.errors?.valorVendaPrazo).toStrictEqual([
        'valorVendaPrazo must not be less than 0',
        'valorVendaPrazo should not be empty',
        'valorVendaPrazo must be a number conforming to the specified constraints'
      ])
    })
    test('Should return error if valorVendaPrazo must not be less than 0', () => {
      const isValid = sut.validate({ ...props, valorVendaPrazo: -1 })
      expect(isValid).toBeFalsy()
      expect(sut.errors?.valorVendaPrazo).toStrictEqual([
        'valorVendaPrazo must not be less than 0'
      ])
    })
  })
  describe('codigoBarra', () => {
    test('Should return error if no codigoBarra provided', () => {
      const isValid = sut.validate({ ...props, codigoBarra: '' })
      expect(isValid).toBeFalsy()
      expect(sut.errors?.codigoBarra).toStrictEqual([
        'codigoBarra should not be empty'
      ])
    })
    test('Should return error if codigoBarra is not string', () => {
      const isValid = sut.validate({ ...props, codigoBarra: 10 as any })
      expect(isValid).toBeFalsy()
      expect(sut.errors?.codigoBarra).toStrictEqual([
        'codigoBarra must be a string',
        'codigoBarra must be shorter than or equal to 20 characters'
      ])
    })
    test('Should return error if codigoBarra is more than 20 caracterer', () => {
      const isValid = sut.validate({ ...props, codigoBarra: 'a'.repeat(21) })
      expect(isValid).toBeFalsy()
      expect(sut.errors?.codigoBarra).toStrictEqual([
        'codigoBarra must be shorter than or equal to 20 characters'
      ])
    })
  })
  describe('valorCusto', () => {
    test('Should return error if no valorCusto provided', () => {
      const isValid = sut.validate({ ...props, valorCusto: '' as any })
      expect(isValid).toBeFalsy()
      expect(sut.errors?.valorCusto).toStrictEqual([
        'valorCusto must not be less than 0',
        'valorCusto should not be empty',
        'valorCusto must be a number conforming to the specified constraints'
      ])
    })
    test('Should return error if valorCusto is null', () => {
      const isValid = sut.validate({ ...props, valorCusto: null as any })
      expect(isValid).toBeFalsy()
      expect(sut.errors?.valorCusto).toStrictEqual([
        'valorCusto must not be less than 0',
        'valorCusto should not be empty',
        'valorCusto must be a number conforming to the specified constraints'
      ])
    })
    test('Should return error if valorCusto must not be less than 0', () => {
      const isValid = sut.validate({ ...props, valorCusto: -1 })
      expect(isValid).toBeFalsy()
      expect(sut.errors?.valorCusto).toStrictEqual([
        'valorCusto must not be less than 0'
      ])
    })
  })
  describe('margemLucro', () => {
    test('Should return error if no margemLucro provided', () => {
      const isValid = sut.validate({ ...props, margemLucro: '' as any })
      expect(isValid).toBeFalsy()
      expect(sut.errors?.margemLucro).toStrictEqual([
        'margemLucro must not be less than 0',
        'margemLucro should not be empty',
        'margemLucro must be a number conforming to the specified constraints'
      ])
    })
    test('Should return error if margemLucro is null', () => {
      const isValid = sut.validate({ ...props, margemLucro: null as any })
      expect(isValid).toBeFalsy()
      expect(sut.errors?.margemLucro).toStrictEqual([
        'margemLucro must not be less than 0',
        'margemLucro should not be empty',
        'margemLucro must be a number conforming to the specified constraints'
      ])
    })
    test('Should return error if margemLucro must not be less than 0', () => {
      const isValid = sut.validate({ ...props, margemLucro: -1 })
      expect(isValid).toBeFalsy()
      expect(sut.errors?.margemLucro).toStrictEqual([
        'margemLucro must not be less than 0'
      ])
    })
  })
  describe('idGrupo', () => {
    test('Should return error if no idGrupo provided', () => {
      const isValid = sut.validate({ ...props, idGrupo: '' as any })
      expect(isValid).toBeFalsy()
      expect(sut.errors?.idGrupo).toStrictEqual([
        'idGrupo should not be empty',
        'idGrupo must be a number conforming to the specified constraints'
      ])
    })
    test('Should return error if idGrupo is null', () => {
      const isValid = sut.validate({ ...props, idGrupo: null as any })
      expect(isValid).toBeFalsy()
      expect(sut.errors?.idGrupo).toStrictEqual([
        'idGrupo should not be empty',
        'idGrupo must be a number conforming to the specified constraints'
      ])
    })
  })
  describe('idMarca', () => {
    test('Should return error if no idMarca provided', () => {
      const isValid = sut.validate({ ...props, idMarca: '' as any })
      expect(isValid).toBeFalsy()
      expect(sut.errors?.idMarca).toStrictEqual([
        'idMarca should not be empty',
        'idMarca must be a number conforming to the specified constraints'
      ])
    })
    test('Should return error if idMarca is null', () => {
      const isValid = sut.validate({ ...props, idMarca: null as any })
      expect(isValid).toBeFalsy()
      expect(sut.errors?.idMarca).toStrictEqual([
        'idMarca should not be empty',
        'idMarca must be a number conforming to the specified constraints'
      ])
    })
  })
  describe('idUnidadeMedida', () => {
    test('Should return error if no idUnidadeMedida provided', () => {
      const isValid = sut.validate({ ...props, idUnidadeMedida: '' as any })
      expect(isValid).toBeFalsy()
      expect(sut.errors?.idUnidadeMedida).toStrictEqual([
        'idUnidadeMedida should not be empty'
      ])
    })
    test('Should return error if idUnidadeMedida is null', () => {
      const isValid = sut.validate({ ...props, idUnidadeMedida: null as any })
      expect(isValid).toBeFalsy()
      expect(sut.errors?.idUnidadeMedida).toStrictEqual([
        'idUnidadeMedida should not be empty',
        'idUnidadeMedida must be a string'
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
})
