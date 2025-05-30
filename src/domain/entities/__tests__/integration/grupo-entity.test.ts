import { EntityValidationError } from '@/domain/errors/validation-error'
import { GrupoEntity } from '@/domain/entities/module-estoque/grupo.entity'
import { mockGrupoProps } from '@/domain/mocks'

describe('GrupoEntity', () => {
  describe('Contructor method', () => {
    test('Should throw an error when creating a grupo with invalid descricao', () => {
      const grupoMock = mockGrupoProps({})
      expect(() => new GrupoEntity({ ...grupoMock, description: null } as any)).toThrow(EntityValidationError)

      expect(() => new GrupoEntity({ ...grupoMock, description: '' })).toThrow(EntityValidationError)

      expect(() => new GrupoEntity({ ...grupoMock, description: 'a'.repeat(31) })).toThrow(EntityValidationError)

      expect(() => new GrupoEntity({ ...grupoMock, description: 123 as any })).toThrow(EntityValidationError)
    })
  })
})
