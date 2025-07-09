import { faker } from '@faker-js/faker'
import { mockProdutoProps } from '@/domain/mocks'
import { type GetProduto } from '@/domain/protocols/module-common/produto'
import { type GetProdutoRepository } from '@/application/protocols/produto/get-produto-repository'
import { ProdutoEntity } from '@/domain/entities/module-common/produto.entity'
import { throwError } from '@/domain/errors/mock-shared'
import { GetProdutoUsecase } from '@/application/usecases/module-common/produto/get-produto-usecase'
import { mockGetGrupoRepository, mockGetMarcaRepository, mockGetProdutoRepository, mockGetUnidadeMedidaRepository } from '@/application/mocks'

type SutTypes = {
  sut: GetProduto
  getProdutoRepositoryStub: GetProdutoRepository
}

const makeSut = (): SutTypes => {
  const getGrupoRepositoryStub = mockGetGrupoRepository()
  const getMarcaRepositoryStub = mockGetMarcaRepository()
  const getUnidadeMedidaRepositoryStub = mockGetUnidadeMedidaRepository()
  const getProdutoRepositoryStub = mockGetProdutoRepository()
  const sut = new GetProdutoUsecase(getGrupoRepositoryStub, getMarcaRepositoryStub, getUnidadeMedidaRepositoryStub, getProdutoRepositoryStub)
  return {
    sut, getProdutoRepositoryStub
  }
}
describe('GetProdutoUsecase', () => {
  let mockId: number
  beforeEach(() => {
    mockId = faker.number.int()
  })
  test('Should call GetProdutoRepository with correctly values', async () => {
    const { sut, getProdutoRepositoryStub } = makeSut()
    const spyGet = jest.spyOn(getProdutoRepositoryStub, 'findById')
    await sut.execute(mockId)
    expect(spyGet).toHaveBeenCalledWith(mockId)
  })
  test('Should throw if GetProdutoRepository throws', async () => {
    const { sut, getProdutoRepositoryStub } = makeSut()

    jest.spyOn(getProdutoRepositoryStub, 'findById').mockImplementationOnce(throwError)
    const promise = sut.execute(mockId)
    await expect(promise).rejects.toThrow()
  })
  test('Should return a ProdutoEntity on success', async () => {
    const { sut, getProdutoRepositoryStub } = makeSut()
    const entity = new ProdutoEntity({ ...mockProdutoProps({}), id: mockId })
    jest.spyOn(getProdutoRepositoryStub, 'findById').mockReturnValueOnce(Promise.resolve(entity))
    const output = await sut.execute(Number(entity.id))
    expect(output).toMatchObject(entity.toJSON())
  })
})
