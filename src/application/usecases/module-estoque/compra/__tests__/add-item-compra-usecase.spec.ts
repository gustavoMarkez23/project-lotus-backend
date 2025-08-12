import { faker } from '@faker-js/faker'
import { throwError } from '@/domain/errors/mock-shared'
import { NotFoundError } from '@/domain/errors/not-found-error'
import { mockAddNewItemsCompraRepository, mockGetCompraRespository } from '@/application/mocks'
import { type GetCompraRepository } from '@/application/protocols/compra/get-compra-repository'
import { mockCompraItemEntity, mockCompraItemProps, mockCompraProps, mockValidateCompraItemHandler } from '@/domain/mocks'
import { CompraEntity } from '@/domain/entities/module-estoque/compra.entity'
import { AddItemCompraUsecase } from '@/application/usecases/module-estoque/compra/add-item-compra-usecase'
import { type ValidateCompraItem } from '@/domain/protocols/module-estoque/compra/validate-compra-item'
import { type InputAddItemCompraDto } from '@/domain/dtos/module-estoque/compra-item-dtos'
import { type AddNewItemsCompraRepository } from '@/application/protocols/compra/add-new-items-compra-repository'
import { CompraItemEntity } from '@/domain/entities/module-estoque/compra-item.entity'

type SutType = {
  sut: AddItemCompraUsecase
  getCompraRepositoryStub: GetCompraRepository
  addNewItemsCompraRepositoryStub: AddNewItemsCompraRepository
  validateCompraItemHandlerStub: ValidateCompraItem
}
const makeSut = (): SutType => {
  const getCompraRepositoryStub = mockGetCompraRespository()
  const addNewItemsCompraRepositoryStub = mockAddNewItemsCompraRepository()
  const validateCompraItemHandlerStub = mockValidateCompraItemHandler()
  const sut = new AddItemCompraUsecase(getCompraRepositoryStub, validateCompraItemHandlerStub, addNewItemsCompraRepositoryStub)

  return {
    sut,
    getCompraRepositoryStub,
    addNewItemsCompraRepositoryStub,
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
  test('Should call AddNewItemsCompraRepository with correct value', async () => {
    const { sut, getCompraRepositoryStub, addNewItemsCompraRepositoryStub } = makeSut()
    const compraMock = new CompraEntity(mockCompraProps({ id: params.idCompra }))
    jest.spyOn(getCompraRepositoryStub, 'findById').mockResolvedValue(compraMock)

    const updateSpy = jest.spyOn(addNewItemsCompraRepositoryStub, 'addItems')
    await sut.execute(params)
    const expectedNewItems = compraMock.itens.filter(i => !i.id)
    expect(updateSpy).toHaveBeenCalledWith(compraMock, expectedNewItems, params.idCompra)
  })
  test('Should throw if AddNewItemsCompraRepository throws', async () => {
    const { sut, addNewItemsCompraRepositoryStub } = makeSut()
    jest.spyOn(addNewItemsCompraRepositoryStub, 'addItems').mockImplementationOnce(throwError)
    const promise = sut.execute(params)
    await expect(promise).rejects.toThrow()
  })
  test('Should return compra with new quantity of itens', async () => {
    const { sut, getCompraRepositoryStub } = makeSut()
    // const existingItens = [
    //   new CompraItemEntity(mockCompraItemProps({ id: faker.number.int() })),
    //   new CompraItemEntity(mockCompraItemProps({ id: faker.number.int() })),
    //   new CompraItemEntity(mockCompraItemProps({ id: faker.number.int() }))
    // ]

    const compraMock = new CompraEntity(mockCompraProps({
      id: params.idCompra,
      itens: [
        new CompraItemEntity(mockCompraItemProps({ id: faker.number.int() })),
        new CompraItemEntity(mockCompraItemProps({ id: faker.number.int() })),
        new CompraItemEntity(mockCompraItemProps({ id: faker.number.int() }))
      ]
    }))

    jest.spyOn(getCompraRepositoryStub, 'findById').mockResolvedValue(compraMock)
    const existingItens = compraMock.itens.map(item => ({ ...item }))

    const result = await sut.execute(params)
    const expectedQuantityItems = existingItens.length + params.itens.length
    expect(result.itens.length).toBe(expectedQuantityItems)
  })
})
