import { mockProdutoProps } from '@/domain/mocks'
import { type SearchProduto } from '@/domain/protocols/module-common/produto/search-produto'
import { type SearchProdutoRepository } from '@/application/protocols/produto'
import { ProdutoEntity } from '@/domain/entities/module-common/produto.entity'
import { SearchProdutoUsecase } from '@/application/usecases/module-common/produto/search-produto-usecase'
import { mockSearchProdutoRepository } from '@/application/mocks'

type SutType = {
  sut: SearchProduto
  searchProdutoRepositoryStub: SearchProdutoRepository
}
const makeSut = (items?: ProdutoEntity[]): SutType => {
  const searchProdutoRepositoryStub = mockSearchProdutoRepository(items)
  const sut = new SearchProdutoUsecase(searchProdutoRepositoryStub)
  return { sut, searchProdutoRepositoryStub }
}
describe('SearchProdutoUsecase', () => {
  test('Should return the produto ordered by createdAt', async () => {
    const createdAt = new Date()
    const items = [
      new ProdutoEntity(mockProdutoProps({ createdAt })),
      new ProdutoEntity(mockProdutoProps({ createdAt: new Date(createdAt.getTime() + 1) }))
    ]
    const { sut } = makeSut(items)
    const output = await sut.execute({ sort: 'createdAt', sortDir: 'asc' })
    expect(output).toStrictEqual({
      items: items.map((item) => item.toJSON()),
      total: 2,
      currentPage: 1,
      lastPage: 1,
      perPage: 15
    })
  })
  test('Should return the natureza operacao without items', async () => {
    const { sut } = makeSut()

    const output = await sut.execute({ sort: 'createdAt', sortDir: 'asc' })
    expect(output).toStrictEqual({
      items: [],
      total: 0,
      currentPage: 1,
      lastPage: 0,
      perPage: 15
    })
  })
})
