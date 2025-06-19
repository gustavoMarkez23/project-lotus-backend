import { EntityValidationError } from '@/domain/errors/validation-error'
import { mockCompraItemProps } from '@/domain/mocks'
import { CompraItemEntity } from '@/domain/entities/module-estoque/compra-item.entity'

describe('CompraItemEntity', () => {
  describe('Contructor method', () => {
    test('Should throw an error when creating a compra item with invalid quantidade', () => {
      const mock = mockCompraItemProps({})
      expect(() => new CompraItemEntity({ ...mock, quantidade: null } as any)).toThrow(EntityValidationError)
      expect(() => new CompraItemEntity({ ...mock, quantidade: '' as any })).toThrow(EntityValidationError)
      expect(() => new CompraItemEntity({ ...mock, quantidade: 0 })).toThrow(EntityValidationError)
      expect(() => new CompraItemEntity({ ...mock, quantidade: -1 })).toThrow(EntityValidationError)
    })
  })
})
