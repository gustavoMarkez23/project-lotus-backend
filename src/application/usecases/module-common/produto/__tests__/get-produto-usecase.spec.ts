import { faker } from '@faker-js/faker'
import { mockProdutoProps } from '@/domain/mocks'
import { type GetProduto } from '@/domain/protocols/module-common/produto'
import { type GetProdutoRepository } from '@/application/protocols/produto/get-produto-repository'
import { ProdutoEntity } from '@/domain/entities/module-common/produto.entity'
import { throwError } from '@/domain/errors/mock-shared'
import { GetProdutoUsecase } from '@/application/usecases/module-common/produto/get-produto-usecase'
import { mockGetProdutoRepository } from '@/application/mocks'

type SutTypes = {
  sut: GetProduto
  getProdutoRepository: GetProdutoRepository
}

const makeSut = (): SutTypes => {
  const getProdutoRepository = mockGetProdutoRepository()
  const sut = new GetProdutoUsecase(getProdutoRepository)
  return {
    sut, getProdutoRepository
  }
}
describe('GetProdutoUsecase', () => {
  let mockId: number
  beforeEach(() => {
    mockId = faker.number.int()
  })
  test('Should call GetProdutoRepository with correctly values', async () => {
    const { sut, getProdutoRepository } = makeSut()
    const spyGet = jest.spyOn(getProdutoRepository, 'findById')
    await sut.execute(mockId)
    expect(spyGet).toHaveBeenCalledWith(mockId)
  })
  test('Should throw if GetProdutoRepository throws', async () => {
    const { sut, getProdutoRepository } = makeSut()

    jest.spyOn(getProdutoRepository, 'findById').mockImplementationOnce(throwError)
    const promise = sut.execute(mockId)
    await expect(promise).rejects.toThrow()
  })
  test('Should return a ProdutoEntity on success', async () => {
    const { sut, getProdutoRepository } = makeSut()
    const entity = new ProdutoEntity({ ...mockProdutoProps({}), id: mockId })
    jest.spyOn(getProdutoRepository, 'findById').mockReturnValueOnce(Promise.resolve(entity))
    const output = await sut.execute(Number(entity.id))
    expect(output).toMatchObject(entity.toJSON())
  })
})
