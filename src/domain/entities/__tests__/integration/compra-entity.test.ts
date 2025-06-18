import { EntityValidationError } from '@/domain/errors/validation-error'
import { CompraEntity } from '@/domain/entities/module-estoque/compra.entity'
import { mockCompraProps } from '@/domain/mocks/mocks-compra'

describe('CompraEntity', () => {
  describe('Contructor method', () => {
    test('Should throw an error when creating a compra with invalid dataCompra', () => {
      const mock = mockCompraProps({})
      expect(() => new CompraEntity({ ...mock, dataCompra: null } as any)).toThrow(EntityValidationError)
      expect(() => new CompraEntity({ ...mock, dataCompra: '' as any })).toThrow(EntityValidationError)
      expect(() => new CompraEntity({ ...mock, dataCompra: 123 as any })).toThrow(EntityValidationError)
    })
  })
})
