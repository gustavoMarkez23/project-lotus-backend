import { mockUnidadeMedidaProps } from '@/domain/mocks'
import { UnidadeMedidaEntity } from '@/domain/entities/module-estoque/unidade-medida.entity'
import { EntityValidationError } from '@/domain/errors/validation-error'

describe('UnidadeMedidaEntity', () => {
  describe('Contructor method', () => {
    test('Should throw an error when creating a unidadeMedida with invalid description', () => {
      const unidadeMedidaMock = mockUnidadeMedidaProps({})
      expect(() => new UnidadeMedidaEntity({ ...unidadeMedidaMock, description: null } as any)).toThrow(EntityValidationError)

      expect(() => new UnidadeMedidaEntity({ ...unidadeMedidaMock, description: '' })).toThrow(EntityValidationError)

      expect(() => new UnidadeMedidaEntity({ ...unidadeMedidaMock, description: 'a'.repeat(31) })).toThrow(EntityValidationError)

      expect(() => new UnidadeMedidaEntity({ ...unidadeMedidaMock, description: 123 as any })).toThrow(EntityValidationError)
    })
  })
})
