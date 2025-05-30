import { EntityValidationError } from '@/domain/errors/validation-error'
import { mockProdutoProps } from '@/domain/mocks/mocks-produto'
import { ProdutoEntity } from '@/domain/entities/module-common/produto.entity'

describe('ProdutoEntity', () => {
  describe('Contructor method', () => {
    test('Should throw an error when creating a grupo with invalid descricao', () => {
      const produtoMock = mockProdutoProps({})
      expect(() => new ProdutoEntity({ ...produtoMock, descricao: null } as any)).toThrow(EntityValidationError)

      expect(() => new ProdutoEntity({ ...produtoMock, descricao: '' })).toThrow(EntityValidationError)

      expect(() => new ProdutoEntity({ ...produtoMock, descricao: 'a'.repeat(31) })).toThrow(EntityValidationError)

      expect(() => new ProdutoEntity({ ...produtoMock, descricao: 123 as any })).toThrow(EntityValidationError)
    })
  })
})
