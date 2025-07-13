import { mockGetProdutoRepository, mockUpdateProdutoRepository } from '@/application/mocks'
import { throwError } from '@/domain/errors/mock-shared'
import { NotFoundError } from '@/domain/errors/not-found-error'
import { mockProdutoProps } from '@/domain/mocks'
import { faker } from '@faker-js/faker'
import { type GetProdutoRepository, type UpdateProdutoRepository } from '@/application/protocols/produto'
import { ProdutoEntity } from '@/domain/entities/module-common/produto.entity'
import { type DeactivateProduto } from '@/domain/protocols/module-common/produto/deactivate-produto'
import { DeactivateProdutoUsecase } from '@/application/usecases/module-common/produto/deactivate-produto-usecase'

type SutType = {
  sut: DeactivateProduto
  getProdutoRepositoryStub: GetProdutoRepository
  updateProdutoRepositoryStub: UpdateProdutoRepository
}
const makeSut = (): SutType => {
  const getProdutoRepositoryStub = mockGetProdutoRepository()
  const updateProdutoRepositoryStub = mockUpdateProdutoRepository()
  const sut = new DeactivateProdutoUsecase(getProdutoRepositoryStub, updateProdutoRepositoryStub)
  return {
    sut, getProdutoRepositoryStub, updateProdutoRepositoryStub
  }
}
describe('DeactivateProdutoUsecase', () => {
  let params: number
  beforeEach(() => {
    params = faker.number.int()
  })
  test('Should call GetProdutoRepository with correctly values', async () => {
    const { sut, getProdutoRepositoryStub } = makeSut()
    const spyGet = jest.spyOn(getProdutoRepositoryStub, 'findById')
    await sut.execute(params)
    expect(spyGet).toHaveBeenCalledWith(params)
  })
  test('Should throw NotFound error if GetProdutoRepository returns null', async () => {
    const { sut, getProdutoRepositoryStub } = makeSut()
    jest.spyOn(getProdutoRepositoryStub, 'findById').mockResolvedValueOnce(null)
    const response = sut.execute(params)
    await expect(response).rejects.toThrow(NotFoundError)
    await expect(response).rejects.toThrow(`Produto not found using ID ${params}`)
  })
  test('Should throw if GetProdutoRepository throws', async () => {
    const { sut, getProdutoRepositoryStub } = makeSut()
    jest.spyOn(getProdutoRepositoryStub, 'findById').mockImplementationOnce(throwError)
    const promise = sut.execute(params)
    await expect(promise).rejects.toThrow()
  })
  test('Should call UpdateProdutoRepository with correct values', async () => {
    const mockProdutoEntity = new ProdutoEntity(mockProdutoProps({ id: params }))
    const { sut, getProdutoRepositoryStub, updateProdutoRepositoryStub } = makeSut()
    jest.spyOn(getProdutoRepositoryStub, 'findById').mockReturnValueOnce(Promise.resolve(mockProdutoEntity))
    const spyUpdate = jest.spyOn(updateProdutoRepositoryStub, 'update')
    await sut.execute(params)
    expect(spyUpdate).toHaveBeenCalledWith(
      expect.objectContaining({
        id: params,
        active: false
      }),
      params
    )
  })
  test('Should throw if UpdateProdutoRepository throws', async () => {
    const { sut, updateProdutoRepositoryStub } = makeSut()
    jest.spyOn(updateProdutoRepositoryStub, 'update').mockImplementationOnce(throwError)
    const promise = sut.execute(params)
    await expect(promise).rejects.toThrow()
  })
  test('Should active a ProdutoEntity on success', async () => {
    const { sut } = makeSut()
    const entity = await sut.execute(params)
    expect(entity.id).toBeDefined()
    expect(entity.active).toBe(false)
    expect(entity.deletedAt).not.toBeNull()
  })
})
