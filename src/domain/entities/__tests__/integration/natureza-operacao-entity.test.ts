import { EntityValidationError } from '@/domain/errors/validation-error'
import { NaturezaOperacaoEntity } from '@/domain/entities/module-common/natureza-operacao.entity'
import { mockNaturezaOperacaoProps } from '@/domain/mocks'

describe('NaturezaOperacaoEntity', () => {
  describe('Contructor method', () => {
    test('Should throw an error when creating a natureza operacao with invalid descricao', () => {
      const mock = mockNaturezaOperacaoProps({})
      expect(() => new NaturezaOperacaoEntity({ ...mock, descricao: null } as any)).toThrow(EntityValidationError)

      expect(() => new NaturezaOperacaoEntity({ ...mock, descricao: '' })).toThrow(EntityValidationError)

      expect(() => new NaturezaOperacaoEntity({ ...mock, descricao: 'a'.repeat(31) })).toThrow(EntityValidationError)

      expect(() => new NaturezaOperacaoEntity({ ...mock, descricao: 123 as any })).toThrow(EntityValidationError)
    })
  })
})
