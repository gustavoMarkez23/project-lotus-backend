import { mockGetCompraRespository, mockUpdateCompraRepository } from '@/application/mocks'
import { type GetCompraRepository } from '@/application/protocols/compra/get-compra-repository'
import { CompraOutputMapper, type InputAddItemCompraDto, type OutputCompra } from '@/domain/dtos/module-estoque/compra-dtos'
import { throwError } from '@/domain/errors/mock-shared'
import { NotFoundError } from '@/domain/errors/not-found-error'
import { mockCompraItem, mockCompraItemProps, mockCompraProps } from '@/domain/mocks'
import { type AddItemCompra } from '@/domain/protocols/module-estoque/compra'
import { faker } from '@faker-js/faker'
import { BaseCompraUsecase } from '@/application/usecases/module-estoque/compra/base-compra-usecase'
import { CompraEntity } from '@/domain/entities/module-estoque/compra.entity'
import { type UpdateCompraRepository } from '@/application/protocols/compra/update-compra-repository'

export class AddItemCompraUsecase extends BaseCompraUsecase implements AddItemCompra {
  constructor (
    getCompraRepository: GetCompraRepository,
    private readonly updateCompraRepository: UpdateCompraRepository
  ) {
    super(getCompraRepository)
  }

  async execute (input: InputAddItemCompraDto): Promise<OutputCompra> {
    const { idCompra, itens } = input
    const compra = await this.getEntity(idCompra)

    for (const item of itens) { compra.addItem(item.idProduto, item.quantidade, item.valorUnitario) }

    await this.updateCompraRepository.update(compra, idCompra)
    return CompraOutputMapper(compra)
  }
}

type SutType = {
  sut: AddItemCompraUsecase
  getCompraRepositoryStub: GetCompraRepository
  updateCompraRepositoryStub: UpdateCompraRepository
}
const makeSut = (): SutType => {
  const getCompraRepositoryStub = mockGetCompraRespository()
  const updateCompraRepositoryStub = mockUpdateCompraRepository()
  const sut = new AddItemCompraUsecase(getCompraRepositoryStub, updateCompraRepositoryStub)

  return {
    sut,
    getCompraRepositoryStub,
    updateCompraRepositoryStub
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
  test('Should call finalizar on CompraEntity', async () => {
    const { sut, getCompraRepositoryStub } = makeSut()
    const itens = [
      mockCompraItem(),
      mockCompraItem(),
      mockCompraItem()
    ]
    params.itens = itens
    const compraMock = new CompraEntity(mockCompraProps({ id: params.idCompra, itens }))
    const addItemSpy = jest.spyOn(compraMock, 'addItem')
    jest.spyOn(getCompraRepositoryStub, 'findById').mockResolvedValue(compraMock)
    await sut.execute(params)

    expect(addItemSpy).toHaveBeenCalledTimes(params.itens.length)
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
      mockCompraItem(),
      mockCompraItem(),
      mockCompraItem()
    ]
    const expectedQuantityItems = itens.length + params.itens.length
    const compraMock = new CompraEntity(mockCompraProps({ id: params.idCompra, itens }))
    jest.spyOn(getCompraRepositoryStub, 'findById').mockResolvedValue(compraMock)

    const entity = await sut.execute(params)
    expect(expectedQuantityItems).toBe(entity.itens.length)
  })
})
