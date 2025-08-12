import { mockGetCompraRespository, mockUpdateCompraRepository } from '@/application/mocks'
import { type GetCompraRepository } from '@/application/protocols/compra/get-compra-repository'
import { type UpdateCompraRepository } from '@/application/protocols/compra/update-compra-repository'
import { type RemoveItemCompra } from '@/domain/protocols/module-estoque/compra'
import { RemoveItemCompraUsecase } from '@/application/usecases/module-estoque/compra/remove-item-compra-usecase'
import { type InputRemoveItemCompraDto } from '@/domain/dtos/module-estoque/compra-item-dtos'
import { faker } from '@faker-js/faker'
import { NotFoundError } from '@/domain/errors/not-found-error'
import { throwError } from '@/domain/errors/mock-shared'
import { CompraEntity } from '@/domain/entities/module-estoque/compra.entity'
import { mockCompraEntity, mockCompraItemEntity, mockCompraItemProps, mockCompraProps } from '@/domain/mocks'
import { CompraItemEntity } from '@/domain/entities/module-estoque/compra-item.entity'

type SutType = {
  sut: RemoveItemCompra
  getCompraRepositoryStub: GetCompraRepository
  updateCompraRepositoryStub: UpdateCompraRepository
}
const makeSut = (): SutType => {
  const getCompraRepositoryStub = mockGetCompraRespository()
  const updateCompraRepositoryStub = mockUpdateCompraRepository()
  const sut = new RemoveItemCompraUsecase(getCompraRepositoryStub, updateCompraRepositoryStub)
  return {
    sut, getCompraRepositoryStub, updateCompraRepositoryStub
  }
}

describe('RemoveItemCompraUsecase', () => {
  let params: InputRemoveItemCompraDto
  beforeEach(() => {
    params = {
      idCompra: faker.number.int(),
      idItem: faker.number.int()
    }
  })
  test('Should call GetCompraRepository with correct value', async () => {
    const { sut, getCompraRepositoryStub } = makeSut()
    const findByIdSpy = jest.spyOn(getCompraRepositoryStub, 'findById')
    await sut.execute(params)
    expect(findByIdSpy).toHaveBeenCalledWith(params.idCompra)
  })
  test('Should throw Notfound if Compra does not exist', async () => {
    const { sut, getCompraRepositoryStub } = makeSut()
    jest.spyOn(getCompraRepositoryStub, 'findById').mockResolvedValue(null)
    const promise = sut.execute(params)
    await expect(promise).rejects.toThrow(new NotFoundError(`Compra not found using ID ${params.idCompra}`))
  })
  test('Should throw if GetCompraRepository throws', async () => {
    const { sut, getCompraRepositoryStub } = makeSut()
    jest.spyOn(getCompraRepositoryStub, 'findById').mockImplementationOnce(throwError)
    const promise = sut.execute(params)
    await expect(promise).rejects.toThrow()
  })
  test('Should call removeItem on CompraEntity', async () => {
    const { sut, getCompraRepositoryStub } = makeSut()
    const compraMock = mockCompraEntity()
    const removeItemSpy = jest.spyOn(compraMock, 'removeItem')
    jest.spyOn(getCompraRepositoryStub, 'findById').mockResolvedValue(compraMock)
    await sut.execute(params)
    expect(removeItemSpy).toHaveBeenCalledWith(params.idItem)
  })
  test('Should call UpdateCompraRepository with correct value', async () => {
    const { sut, getCompraRepositoryStub, updateCompraRepositoryStub } = makeSut()
    const compraMock = new CompraEntity(mockCompraProps({}))
    jest.spyOn(getCompraRepositoryStub, 'findById').mockResolvedValue(compraMock)
    const updateSpy = jest.spyOn(updateCompraRepositoryStub, 'update')
    await sut.execute(params)
    expect(updateSpy).toHaveBeenCalledWith(compraMock, params.idCompra)
  })
  test('Should throw if UpdateCompraRepository throws', async () => {
    const { sut, updateCompraRepositoryStub } = makeSut()
    jest.spyOn(updateCompraRepositoryStub, 'update').mockImplementationOnce(throwError)
    const promise = sut.execute(params)
    await expect(promise).rejects.toThrow()
  })
  test('Should return updated compra on success', async () => {
    const { sut, getCompraRepositoryStub } = makeSut()
    const compraMock = new CompraEntity(mockCompraProps({
      id: params.idCompra,
      itens: [
        mockCompraItemEntity(),
        mockCompraItemEntity(),
        new CompraItemEntity(mockCompraItemProps({ id: params.idItem }))
      ]
    }))
    jest.spyOn(getCompraRepositoryStub, 'findById').mockResolvedValue(compraMock)
    const entity = await sut.execute(params)
    expect(entity.id).toBe(params.idCompra)
    expect(entity.itens.length).toBe(3)
  })
})
