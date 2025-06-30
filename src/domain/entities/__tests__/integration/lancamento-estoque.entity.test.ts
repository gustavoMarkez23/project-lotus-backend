import { mockLancamentoEstoqueProps } from '@/domain/mocks'
import { LancamentoEstoqueEntity } from '../../module-estoque/lancamento-estoque.entity'
import { EntityValidationError } from '@/domain/errors/validation-error'

describe('LancamentoEstoqueEntity', () => {
  describe('Contructor method', () => {
    test('Should throw an error when creating a local estoque with invalid descricao', () => {
      const mock = mockLancamentoEstoqueProps({})
      expect(() => new LancamentoEstoqueEntity({ ...mock, idProduto: null } as any)).toThrow(EntityValidationError)
      expect(() => new LancamentoEstoqueEntity({ ...mock, idProduto: '' as any })).toThrow(EntityValidationError)
    })
  })
})
