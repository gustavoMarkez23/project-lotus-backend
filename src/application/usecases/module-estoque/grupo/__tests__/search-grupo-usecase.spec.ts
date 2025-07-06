import { type SearchGrupoRepository } from '@/application/protocols/grupo'
import { GrupoEntity } from '@/domain/entities/module-estoque/grupo.entity'
import { type SearchGrupo } from '@/domain/protocols/module-estoque/grupo'
import { SearchGrupoUsecase } from '@/application/usecases/module-estoque/grupo/search-grupo-usecase'
import { mockGrupoProps } from '@/domain/mocks'
import { mockSearchGrupoRepository } from '@/application/mocks'

type SutType = {
  sut: SearchGrupo
  searchGrupoRepositoryStub: SearchGrupoRepository
}
const makeSut = (items?: GrupoEntity[]): SutType => {
  const searchGrupoRepositoryStub = mockSearchGrupoRepository(items)
  const sut = new SearchGrupoUsecase(searchGrupoRepositoryStub)
  return { sut, searchGrupoRepositoryStub }
}
describe('SeacrhGrupoUsecase', () => {
  test('Should return the grupo ordered by createdAt', async () => {
    const createdAt = new Date()
    const items = [
      new GrupoEntity(mockGrupoProps({ createdAt })),
      new GrupoEntity(mockGrupoProps({ createdAt: new Date(createdAt.getTime() + 1) }))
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
  test('Should return the grupo without items', async () => {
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
