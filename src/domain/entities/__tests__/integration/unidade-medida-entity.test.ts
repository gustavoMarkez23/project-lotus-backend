import { mockUnidadeMedidaProps } from '@/domain/mocks'
import { UnidadeMedidaEntity } from '@/domain/entities/module-estoque/unidade-medida.entity'
import { EntityValidationError } from '@/domain/errors/validation-error'

describe('UnidadeMedidaEntity', () => {
  describe('Contructor method', () => {
    test('Should throw an error when creating a unidadeMedida with invalid descricao', () => {
      const unidadeMedidaMock = mockUnidadeMedidaProps({})
      expect(() => new UnidadeMedidaEntity({ ...unidadeMedidaMock, descricao: null } as any)).toThrow(EntityValidationError)

      expect(() => new UnidadeMedidaEntity({ ...unidadeMedidaMock, descricao: '' })).toThrow(EntityValidationError)

      expect(() => new UnidadeMedidaEntity({ ...unidadeMedidaMock, descricao: 'a'.repeat(31) })).toThrow(EntityValidationError)

      expect(() => new UnidadeMedidaEntity({ ...unidadeMedidaMock, descricao: 123 as any })).toThrow(EntityValidationError)
    })
  })
})
