import { EntityValidationError } from '@/domain/errors/validation-error'
import { EstoqueEntity } from '@/domain/entities/module-estoque/estoque.entity'
import { mockEstoqueProps } from '@/domain/mocks/mocks-estoque'

describe('EstoqueEntity', () => {
  describe('Contructor method', () => {
    test('Should throw an error when creating a estoque with invalid quantidade', () => {
      const mock = mockEstoqueProps({})
      expect(() => new EstoqueEntity({ ...mock, quantidade: null } as any)).toThrow(EntityValidationError)
      expect(() => new EstoqueEntity({ ...mock, quantidade: '' as any })).toThrow(EntityValidationError)
      expect(() => new EstoqueEntity({ ...mock, quantidade: 'a' as any })).toThrow(EntityValidationError)
      expect(() => new EstoqueEntity({ ...mock, quantidade: -123 })).toThrow(EntityValidationError)
    })
  })
})
