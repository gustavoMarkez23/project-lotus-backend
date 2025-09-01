import { EntityValidationError } from '@/domain/errors/validation-error'
import { mockEnderecoProps } from '@/domain/mocks'
import { EnderecoEntity } from '@/domain/entities/module-common/pessoa/endereco.entity'

describe('EnderecoEntity', () => {
  describe('Contructor method', () => {
    test('Should throw an error when creating a grupo with invalid descricao', () => {
      const mock = mockEnderecoProps({})
      expect(() => new EnderecoEntity({ ...mock, logradouro: null } as any)).toThrow(EntityValidationError)

      expect(() => new EnderecoEntity({ ...mock, logradouro: '' })).toThrow(EntityValidationError)

      expect(() => new EnderecoEntity({ ...mock, logradouro: 'a'.repeat(101) })).toThrow(EntityValidationError)

      expect(() => new EnderecoEntity({ ...mock, logradouro: 123 as any })).toThrow(EntityValidationError)
    })
  })
})
