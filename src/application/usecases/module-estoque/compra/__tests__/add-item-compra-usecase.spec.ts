import { mockGetCompraRespository, mockUpdateCompraRepository } from '@/application/mocks'
import { type GetCompraRepository } from '@/application/protocols/compra/get-compra-repository'
import { throwError } from '@/domain/errors/mock-shared'
import { NotFoundError } from '@/domain/errors/not-found-error'
import { mockCompraItemEntity, mockCompraItemProps, mockCompraProps, mockValidateCompraItemHandler } from '@/domain/mocks'
import { faker } from '@faker-js/faker'
import { CompraEntity } from '@/domain/entities/module-estoque/compra.entity'
import { type UpdateCompraRepository } from '@/application/protocols/compra/update-compra-repository'
import { AddItemCompraUsecase } from '@/application/usecases/module-estoque/compra/add-item-compra-usecase'
import { type ValidateCompraItem } from '@/domain/protocols/module-estoque/compra/validate-compra-item'
import { type InputAddItemCompraDto } from '@/domain/dtos/module-estoque/compra-item-dtos'

type SutType = {
  sut: AddItemCompraUsecase
  getCompraRepositoryStub: GetCompraRepository
  updateCompraRepositoryStub: UpdateCompraRepository
  validateCompraItemHandlerStub: ValidateCompraItem
}
const makeSut = (): SutType => {
  const getCompraRepositoryStub = mockGetCompraRespository()
  const updateCompraRepositoryStub = mockUpdateCompraRepository()
  const validateCompraItemHandlerStub = mockValidateCompraItemHandler()
  const sut = new AddItemCompraUsecase(getCompraRepositoryStub, validateCompraItemHandlerStub, updateCompraRepositoryStub)

  return {
    sut,
    getCompraRepositoryStub,
    updateCompraRepositoryStub,
    validateCompraItemHandlerStub
  }
}

describe('AddItemCompraUsecase', () => {
  let params: InputAddItemCompraDto
  beforeEach(() => {
    params = {
      idCompra: faker.number.int(),
      itens: [
        mockCompraItemProps({}),
        mockCompraItemProps({})
      ]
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
  test('Should call ValidateCompraItemHandler.handle with correct values', async () => {
    const { sut, validateCompraItemHandlerStub } = makeSut()
    const handleSpy = jest.spyOn(validateCompraItemHandlerStub, 'handle')

    await sut.execute(params)
    expect(handleSpy).toHaveBeenCalledWith(params.itens)
  })
  test('Should call addItem on CompraEntity', async () => {
    const { sut, getCompraRepositoryStub } = makeSut()
    const inputItens = [
      mockCompraItemEntity(),
      mockCompraItemEntity(),
      mockCompraItemEntity()
    ]
    const entityItens = []

    params.itens = inputItens
    const compraMock = new CompraEntity(mockCompraProps({ id: params.idCompra, itens: entityItens }))
    const addItemSpy = jest.spyOn(compraMock, 'addItem')
    jest.spyOn(getCompraRepositoryStub, 'findById').mockResolvedValue(compraMock)
    await sut.execute(params)

    expect(addItemSpy).toHaveBeenCalledTimes(inputItens.length)
  })
  test('Should call UpdateCompraRepository with correct value', async () => {
    const { sut, getCompraRepositoryStub, updateCompraRepositoryStub } = makeSut()
    const compraMock = new CompraEntity(mockCompraProps({ id: params.idCompra }))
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
  test('Should return compra with new quantity of itens', async () => {
    const { sut, getCompraRepositoryStub } = makeSut()
    const itens = [
      mockCompraItemEntity(),
      mockCompraItemEntity(),
      mockCompraItemEntity()
    ]
    const expectedQuantityItems = itens.length + params.itens.length
    const compraMock = new CompraEntity(mockCompraProps({ id: params.idCompra, itens }))
    jest.spyOn(getCompraRepositoryStub, 'findById').mockResolvedValue(compraMock)

    const entity = await sut.execute(params)
    expect(expectedQuantityItems).toBe(entity.itens.length)
  })
})
