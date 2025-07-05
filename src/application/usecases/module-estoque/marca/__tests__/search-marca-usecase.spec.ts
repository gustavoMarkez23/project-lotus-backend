import { mockSearchMarcaRepository } from '@/application/mocks'
import { type SearchMarcaRepository } from '@/application/protocols/marca'
import { MarcaEntity } from '@/domain/entities/module-estoque/marca.entity'
import { mockMarcaProps } from '@/domain/mocks'
import { type SearchMarca } from '@/domain/protocols/module-estoque/marca'
import { SearchMarcaUsecase } from '@/application/usecases/module-estoque/marca/search-marca-usecase'

type SutType = {
  sut: SearchMarca
  searchMarcaRepositoryStub: SearchMarcaRepository
}
const makeSut = (items?: MarcaEntity[]): SutType => {
  const searchMarcaRepositoryStub = mockSearchMarcaRepository(items)
  const sut = new SearchMarcaUsecase(searchMarcaRepositoryStub)
  return { sut, searchMarcaRepositoryStub }
}
describe('SeacrhMarcaUsecase', () => {
  test('Should return the marca ordered by createdAt', async () => {
    const createdAt = new Date()
    const items = [
      new MarcaEntity(mockMarcaProps({ createdAt })),
      new MarcaEntity(mockMarcaProps({ createdAt: new Date(createdAt.getTime() + 1) }))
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
  test('Should return the marca without items', async () => {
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
