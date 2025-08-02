import { faker } from '@faker-js/faker'
import { type InputUpdateItemCompraDto } from '@/domain/dtos/module-estoque/compra-item-dtos'
import { mockCompraItemProps, mockCompraProps } from '@/domain/mocks'
import { type UpdateItemCompra } from '@/domain/protocols/module-estoque/compra/update-item-compra'
import { type GetCompraRepository } from '@/application/protocols/compra/get-compra-repository'
import { mockGetCompraRespository, mockUpdateCompraRepository } from '@/application/mocks'
import { throwError } from '@/domain/errors/mock-shared'
import { NotFoundError } from '@/domain/errors/not-found-error'
import { CompraEntity } from '@/domain/entities/module-estoque/compra.entity'
import { CompraItemEntity } from '@/domain/entities/module-estoque/compra-item.entity'
import { type UpdateCompraRepository } from '@/application/protocols/compra/update-compra-repository'
import { UpdateItemCompraUsecase } from '@/application/usecases/module-estoque/compra/update-item-compra-usecase'

type SutType = {
  sut: UpdateItemCompra
  getCompraRepositoryStub: GetCompraRepository
  updateCompraRepositoryStub: UpdateCompraRepository
}

const makeSut = (): SutType => {
  const getCompraRepositoryStub = mockGetCompraRespository()
  const updateCompraRepositoryStub = mockUpdateCompraRepository()
  const sut = new UpdateItemCompraUsecase(getCompraRepositoryStub, updateCompraRepositoryStub)
  return {
    sut, getCompraRepositoryStub, updateCompraRepositoryStub
  }
}

const mockCompraEntityWithItem = (idCompra: number, idItem: number): CompraEntity => {
  const itens = [new CompraItemEntity(mockCompraItemProps({ id: idItem }))]
  return new CompraEntity(mockCompraProps({ id: idCompra, itens }))
}
describe('UpdateItemCompraUsecase', () => {
  let params: InputUpdateItemCompraDto
  beforeEach(() => {
    params = {
      idCompra: faker.number.int(),
      item: {
        idItem: faker.number.int(),
        quantidade: faker.number.float({ min: 1, max: 100, fractionDigits: 2 }),
        valorUnitario: faker.number.float({ min: 1, max: 100, fractionDigits: 2 })
      }
    }
  })
  test('Should call GetCompraRepository with correct value', async () => {
    const { sut, getCompraRepositoryStub } = makeSut()
    jest.spyOn(getCompraRepositoryStub, 'findById').mockResolvedValue(
      mockCompraEntityWithItem(params.idCompra, params.item.idItem)
    )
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
  test('Should call updateItem on CompraEntity', async () => {
    const { sut, getCompraRepositoryStub } = makeSut()
    const compraMock = mockCompraEntityWithItem(params.idCompra, params.item.idItem)
    const updateItemSpy = jest.spyOn(compraMock, 'updateItem')
    jest.spyOn(getCompraRepositoryStub, 'findById').mockResolvedValue(compraMock)
    await sut.execute(params)
    expect(updateItemSpy).toHaveBeenCalledWith(params.item.idItem, params.item.quantidade, params.item.valorUnitario)
  })
  test('Should call UpdateCompraRepository with correct value', async () => {
    const { sut, getCompraRepositoryStub, updateCompraRepositoryStub } = makeSut()
    const compraMock = mockCompraEntityWithItem(params.idCompra, params.item.idItem)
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
    const compraMock = mockCompraEntityWithItem(params.idCompra, params.item.idItem)
    jest.spyOn(getCompraRepositoryStub, 'findById').mockResolvedValue(compraMock)
    const entity = await sut.execute(params)
    expect(entity.id).toBe(params.idCompra)
    expect(entity.itens[0].quantidade).toBe(params.item.quantidade)
    expect(entity.itens[0].valorUnitario).toBe(params.item.valorUnitario)
    expect(entity.itens[0].valorTotal).toBe(params.item.valorUnitario * params.item.quantidade)
  })
})
