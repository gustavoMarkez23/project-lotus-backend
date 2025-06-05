import { EntityValidationError } from '@/domain/errors/validation-error'
import { mockMarcaProps } from '@/domain/mocks'
import { MarcaEntity } from '../../module-estoque/marca.entity'

describe('MarcaEntity', () => {
  describe('Contructor method', () => {
    test('Should throw an error when creating a marca with invalid descricao', () => {
      const mock = mockMarcaProps({})
      expect(() => new MarcaEntity({ ...mock, descricao: null } as any)).toThrow(EntityValidationError)

      expect(() => new MarcaEntity({ ...mock, descricao: '' })).toThrow(EntityValidationError)

      expect(() => new MarcaEntity({ ...mock, descricao: 'a'.repeat(31) })).toThrow(EntityValidationError)

      expect(() => new MarcaEntity({ ...mock, descricao: 123 as any })).toThrow(EntityValidationError)
    })
  })
})
