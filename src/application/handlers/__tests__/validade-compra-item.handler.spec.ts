import { mockGetManyProdutoRepository } from '@/application/mocks'
import { type GetManyProdutoRepository } from '@/application/protocols/produto'
import { type ValidateCompraItem } from '@/domain/protocols/module-estoque/compra/validate-compra-item'
import { ValidadeCompraItemHandler } from '@/application/handlers/validade-compra-item.handler'
import { type CompraItemProps } from '@/domain/entities/module-estoque/compra-item.entity'
import { mockCompraItemProps, mockProdutoEntity } from '@/domain/mocks'
import { throwError } from '@/domain/errors/mock-shared'
import { NotFoundError } from '@/domain/errors/not-found-error'

type SutType = {
  sut: ValidateCompraItem
  getManyProdutoRepositoryStub: GetManyProdutoRepository
}
const makeSut = (): SutType => {
  const getManyProdutoRepositoryStub = mockGetManyProdutoRepository()
  const sut = new ValidadeCompraItemHandler(getManyProdutoRepositoryStub)
  return {
    sut, getManyProdutoRepositoryStub
  }
}
describe('ValidadeCompraItemHandler', () => {
  let param: CompraItemProps[]
  beforeEach(() => {
    param = [
      mockCompraItemProps({}),
      mockCompraItemProps({}),
      mockCompraItemProps({})
    ]
  })
  test('Should not call GetManyProdutoRepository if input is empty', async () => {
    const { sut, getManyProdutoRepositoryStub } = makeSut()
    const findManyByIdSpy = jest.spyOn(getManyProdutoRepositoryStub, 'findManyById')
    await sut.handle([])
    expect(findManyByIdSpy).not.toHaveBeenCalled()
  })
  test('Should call GetManyProdutoRepository with correct list ids', async () => {
    const { sut, getManyProdutoRepositoryStub } = makeSut()
    const findManyByIdSpy = jest.spyOn(getManyProdutoRepositoryStub, 'findManyById')
    await sut.handle(param)
    expect(findManyByIdSpy).toHaveBeenCalledTimes(1)
    expect(findManyByIdSpy).toHaveBeenCalledWith(param.map(o => o.idProduto))
  })
  test('Should throw if GetManyProdutoRepository throws', async () => {
    const { sut, getManyProdutoRepositoryStub } = makeSut()
    jest.spyOn(getManyProdutoRepositoryStub, 'findManyById').mockImplementationOnce(throwError)
    const promise = sut.handle(param)

    await expect(promise).rejects.toThrow()
  })
  test('Should throw NotFoundException if GetManyProdutoRepository does not find all of products', async () => {
    const { sut, getManyProdutoRepositoryStub } = makeSut()
    jest.spyOn(getManyProdutoRepositoryStub, 'findManyById').mockReturnValueOnce(Promise.resolve([mockProdutoEntity()]))
    const promise = sut.handle(param)
    await expect(promise).rejects.toThrow(new NotFoundError(`Produtos not found using IDs ${param.map(o => o.idProduto).join(', ')}`))
  })
})
