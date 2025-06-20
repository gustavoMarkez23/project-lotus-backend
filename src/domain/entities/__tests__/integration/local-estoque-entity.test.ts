import { EntityValidationError } from '@/domain/errors/validation-error'
import { mockLocalEstoqueProps } from '@/domain/mocks'
import { LocalEstoqueEntity } from '@/domain/entities/module-estoque/local-estoque.entity'

describe('LocalEstoqueEntity', () => {
  describe('Contructor method', () => {
    test('Should throw an error when creating a local estoque with invalid descricao', () => {
      const mock = mockLocalEstoqueProps({})
      expect(() => new LocalEstoqueEntity({ ...mock, descricao: null } as any)).toThrow(EntityValidationError)

      expect(() => new LocalEstoqueEntity({ ...mock, descricao: '' })).toThrow(EntityValidationError)

      expect(() => new LocalEstoqueEntity({ ...mock, descricao: 'a'.repeat(31) })).toThrow(EntityValidationError)

      expect(() => new LocalEstoqueEntity({ ...mock, descricao: 123 as any })).toThrow(EntityValidationError)
    })
  })
})
