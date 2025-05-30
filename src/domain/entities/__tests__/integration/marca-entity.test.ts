import { EntityValidationError } from '@/domain/errors/validation-error'
import { mockMarcaProps } from '@/domain/mocks'
import { MarcaEntity } from '../../module-estoque/marca.entity'

describe('MarcaEntity', () => {
  describe('Contructor method', () => {
    test('Should throw an error when creating a marca with invalid descricao', () => {
      const mock = mockMarcaProps({})
      expect(() => new MarcaEntity({ ...mock, description: null } as any)).toThrow(EntityValidationError)

      expect(() => new MarcaEntity({ ...mock, description: '' })).toThrow(EntityValidationError)

      expect(() => new MarcaEntity({ ...mock, description: 'a'.repeat(31) })).toThrow(EntityValidationError)

      expect(() => new MarcaEntity({ ...mock, description: 123 as any })).toThrow(EntityValidationError)
    })
  })
})
