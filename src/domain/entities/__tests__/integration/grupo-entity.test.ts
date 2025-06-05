import { EntityValidationError } from '@/domain/errors/validation-error'
import { GrupoEntity } from '@/domain/entities/module-estoque/grupo.entity'
import { mockGrupoProps } from '@/domain/mocks'

describe('GrupoEntity', () => {
  describe('Contructor method', () => {
    test('Should throw an error when creating a grupo with invalid descricao', () => {
      const grupoMock = mockGrupoProps({})
      expect(() => new GrupoEntity({ ...grupoMock, descricao: null } as any)).toThrow(EntityValidationError)

      expect(() => new GrupoEntity({ ...grupoMock, descricao: '' })).toThrow(EntityValidationError)

      expect(() => new GrupoEntity({ ...grupoMock, descricao: 'a'.repeat(31) })).toThrow(EntityValidationError)

      expect(() => new GrupoEntity({ ...grupoMock, descricao: 123 as any })).toThrow(EntityValidationError)
    })
  })
})
