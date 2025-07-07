import { mockSearchUnidadeMedidaRepository } from '@/application/mocks'
import { mockUnidadeMedidaProps } from '@/domain/mocks'
import { type SearchUnidadeMedida } from '@/domain/protocols/module-estoque/unidade-medida'
import { type SearchUnidadeMedidaRepository } from '@/application/protocols/unidade-medida/search-unidade-medida-repository'
import { UnidadeMedidaEntity } from '@/domain/entities/module-estoque/unidade-medida.entity'
import { SearchUnidadeMedidaUsecase } from '@/application/usecases/module-estoque/unidade-medida/search-unidade-medida-usecase'

type SutType = {
  sut: SearchUnidadeMedida
  searchUnidadeMedidaRepositoryStub: SearchUnidadeMedidaRepository
}
const makeSut = (items?: UnidadeMedidaEntity[]): SutType => {
  const searchUnidadeMedidaRepositoryStub = mockSearchUnidadeMedidaRepository(items)
  const sut = new SearchUnidadeMedidaUsecase(searchUnidadeMedidaRepositoryStub)
  return { sut, searchUnidadeMedidaRepositoryStub }
}
describe('SeacrhUnidadeMedidaUsecase', () => {
  test('Should return the unidade medida ordered by createdAt', async () => {
    const createdAt = new Date()
    const items = [
      new UnidadeMedidaEntity(mockUnidadeMedidaProps({ createdAt })),
      new UnidadeMedidaEntity(mockUnidadeMedidaProps({ createdAt: new Date(createdAt.getTime() + 1) }))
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
  test('Should return the UnidadeMedida without items', async () => {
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
