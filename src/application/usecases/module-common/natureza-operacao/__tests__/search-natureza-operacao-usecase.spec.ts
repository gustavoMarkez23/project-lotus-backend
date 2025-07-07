import { mockNaturezaOperacaoProps } from '@/domain/mocks'
import { type SearchNaturezaOperacao } from '@/domain/protocols/module-common/natureza-operacao/search-natureza-operacao'
import { type SearchNaturezaOperacaoRepository } from '@/application/protocols/natureza-operacao'
import { NaturezaOperacaoEntity } from '@/domain/entities/module-common/natureza-operacao.entity'
import { SearchNaturezaOperacaoUsecase } from '@/application/usecases/module-common/natureza-operacao/search-natureza-operacao-usecase'
import { mockSearchNaturezaOperacaoRepository } from '@/application/mocks'

type SutType = {
  sut: SearchNaturezaOperacao
  searchNaturezaOperacaoRepositoryStub: SearchNaturezaOperacaoRepository
}
const makeSut = (items?: NaturezaOperacaoEntity[]): SutType => {
  const searchNaturezaOperacaoRepositoryStub = mockSearchNaturezaOperacaoRepository(items)
  const sut = new SearchNaturezaOperacaoUsecase(searchNaturezaOperacaoRepositoryStub)
  return { sut, searchNaturezaOperacaoRepositoryStub }
}
describe('SearchNaturezaOperacaoUsecase', () => {
  test('Should return the grupo ordered by createdAt', async () => {
    const createdAt = new Date()
    const items = [
      new NaturezaOperacaoEntity(mockNaturezaOperacaoProps({ createdAt })),
      new NaturezaOperacaoEntity(mockNaturezaOperacaoProps({ createdAt: new Date(createdAt.getTime() + 1) }))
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
