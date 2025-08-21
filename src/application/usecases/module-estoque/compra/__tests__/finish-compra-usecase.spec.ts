import { mockSaveEstoqueRepository, mockGetEstoqueByProdutoAndLocalEstoqueRepository, mockGetCompraRespository, mockUpdateCompraRepository, mockUnitOfWork } from '@/application/mocks'
import { type GetCompraRepository } from '@/application/protocols/compra/get-compra-repository'
import { type SaveEstoqueRepository } from '@/application/protocols/estoque/save-estoque-repository'
import { type GetEstoqueByProdutoAndLocalEstoqueRepository } from '@/application/protocols/estoque/get-estoque-by-produto-and-localestoque-repository'
import { type InputFinishCompraDto } from '@/domain/dtos/module-estoque/compra-dtos'
import { CompraItemEntity } from '@/domain/entities/module-estoque/compra-item.entity'
import { CompraEntity } from '@/domain/entities/module-estoque/compra.entity'
import { NotFoundError } from '@/domain/errors/not-found-error'
import { mockCompraEntity, mockCompraItemProps, mockCompraProps, mockCreateLancamentoHandlerEstoque } from '@/domain/mocks'
import { type FinishCompra } from '@/domain/protocols/module-estoque/compra'
import { faker } from '@faker-js/faker'
import { EstoqueEntity } from '@/domain/entities/module-estoque/estoque.entity'
import { mockEstoqueProps } from '@/domain/mocks/mocks-estoque'
import { type CreateLancamentoEstoqueEvent } from '@/domain/protocols/module-estoque/lancamento-estoque/create-lancamento-estoque.event'
import { type UpdateCompraRepository } from '@/application/protocols/compra/update-compra-repository'
import { FinishCompraUsecase } from '@/application/usecases/module-estoque/compra/finish-compra-usecase'
import { type UnitOfWork } from '@/application/protocols/common/unit-of-work'
import { EntradaEstoqueDomainEvent } from '@/domain/events/entrada-estoque.domain-event'
import { throwError } from '@/domain/errors/mock-shared'

type SutType = {
  sut: FinishCompra
  unitOfWorkStub: UnitOfWork
  getCompraRepositoryStub: GetCompraRepository
  getEstoqueByProdutoAndLocalEstoqueRepositoryStub: GetEstoqueByProdutoAndLocalEstoqueRepository
  saveEstoqueRepositoryStub: SaveEstoqueRepository
  createLancamentoEstoqueHandlerStub: CreateLancamentoEstoqueEvent
  updateCompraRepositoryStub: UpdateCompraRepository
}
const makeSut = (): SutType => {
  const unitOfWorkStub = mockUnitOfWork()
  const getCompraRepositoryStub = mockGetCompraRespository()
  const getEstoqueByProdutoAndLocalEstoqueRepositoryStub = mockGetEstoqueByProdutoAndLocalEstoqueRepository()
  const saveEstoqueRepositoryStub = mockSaveEstoqueRepository()
  const createLancamentoEstoqueHandlerStub = mockCreateLancamentoHandlerEstoque()
  const updateCompraRepositoryStub = mockUpdateCompraRepository()
  const sut = new FinishCompraUsecase(
    unitOfWorkStub,
    getCompraRepositoryStub,
    getEstoqueByProdutoAndLocalEstoqueRepositoryStub,
    saveEstoqueRepositoryStub,
    createLancamentoEstoqueHandlerStub,
    updateCompraRepositoryStub
  )

  return {
    sut,
    unitOfWorkStub,
    getCompraRepositoryStub,
    getEstoqueByProdutoAndLocalEstoqueRepositoryStub,
    saveEstoqueRepositoryStub,
    createLancamentoEstoqueHandlerStub,
    updateCompraRepositoryStub
  }
}

describe('CreateCompraUsecase', () => {
  let params: InputFinishCompraDto
  beforeEach(() => {
    params = {
      idCompra: faker.number.int(),
      idLocalEstoque: faker.number.int()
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
    const compraMock = mockCompraEntity()
    const finalizarSpy = jest.spyOn(compraMock, 'finalizar')
    jest.spyOn(getCompraRepositoryStub, 'findById').mockResolvedValue(compraMock)
    await sut.execute(params)

    expect(finalizarSpy).toHaveBeenCalled()
  })
  test('Should call GetEstoqueByProdutoAndLocalEstoqueRepository for each item', async () => {
    const { sut, getCompraRepositoryStub, getEstoqueByProdutoAndLocalEstoqueRepositoryStub } = makeSut()
    const findByProdutoAndLocalSpy = jest.spyOn(getEstoqueByProdutoAndLocalEstoqueRepositoryStub, 'findByProdutoAndLocal')
    const compraMock = new CompraEntity(mockCompraProps({
      id: params.idCompra,
      itens: [
        new CompraItemEntity(mockCompraItemProps({})),
        new CompraItemEntity(mockCompraItemProps({}))
      ]
    }))
    jest.spyOn(getCompraRepositoryStub, 'findById').mockResolvedValue(compraMock)
    await sut.execute(params)
    expect(findByProdutoAndLocalSpy).toHaveBeenCalledTimes(2)
  })
  test('Should throw if GetEstoqueByProdutoAndLocalEstoqueRepository throws', async () => {
    const { sut, getEstoqueByProdutoAndLocalEstoqueRepositoryStub } = makeSut()
    jest.spyOn(getEstoqueByProdutoAndLocalEstoqueRepositoryStub, 'findByProdutoAndLocal').mockImplementationOnce(throwError)
    const promise = sut.execute(params)
    await expect(promise).rejects.toThrow()
  })
  test('Should create EstoqueEntity with correct initial quantity if not found', async () => {
    const { sut, getCompraRepositoryStub, getEstoqueByProdutoAndLocalEstoqueRepositoryStub, saveEstoqueRepositoryStub } = makeSut()
    const compraMock = new CompraEntity(mockCompraProps({
      id: params.idCompra,
      itens: [new CompraItemEntity(mockCompraItemProps({ idProduto: 1, quantidade: 10 }))]
    }))
    jest.spyOn(getCompraRepositoryStub, 'findById').mockResolvedValue(compraMock)
    jest.spyOn(getEstoqueByProdutoAndLocalEstoqueRepositoryStub, 'findByProdutoAndLocal').mockResolvedValueOnce(null)

    const saveSpy = jest.spyOn(saveEstoqueRepositoryStub, 'save')

    await sut.execute(params)

    expect(saveSpy).toHaveBeenCalledWith(expect.objectContaining({
      idProduto: 1,
      idLocalEstoque: params.idLocalEstoque,
      quantidade: 10
    }))
  })
  test('Should call entrada method on EstoqueEntity with correct quantity', async () => {
    const { sut, getCompraRepositoryStub, getEstoqueByProdutoAndLocalEstoqueRepositoryStub } = makeSut()
    const mockQuantity = faker.number.int()
    const item = new CompraItemEntity(mockCompraItemProps({ idProduto: 1, quantidade: mockQuantity }))
    const compraMock = new CompraEntity(mockCompraProps({ id: params.idCompra, itens: [item] }))
    const estoqueMock = new EstoqueEntity(mockEstoqueProps({ idProduto: 1, idLocalEstoque: params.idLocalEstoque, quantidade: 5 }))
    const entradaSpy = jest.spyOn(estoqueMock, 'entrada')

    jest.spyOn(getCompraRepositoryStub, 'findById').mockResolvedValue(compraMock)
    jest.spyOn(getEstoqueByProdutoAndLocalEstoqueRepositoryStub, 'findByProdutoAndLocal').mockResolvedValueOnce(estoqueMock)

    await sut.execute(params)

    expect(entradaSpy).toHaveBeenCalledWith(mockQuantity)
  })
  test('Should call SaveEstoqueRepository for each item', async () => {
    const { sut, getCompraRepositoryStub, saveEstoqueRepositoryStub } = makeSut()
    const compraMock = new CompraEntity(mockCompraProps({
      id: params.idCompra,
      itens: [
        new CompraItemEntity(mockCompraItemProps({ idProduto: 1 })),
        new CompraItemEntity(mockCompraItemProps({ idProduto: 2 }))
      ]
    }))
    jest.spyOn(getCompraRepositoryStub, 'findById').mockResolvedValue(compraMock)
    const saveSpy = jest.spyOn(saveEstoqueRepositoryStub, 'save')

    await sut.execute(params)

    expect(saveSpy).toHaveBeenCalledTimes(2)
  })
  test('Should call CreateLancamentoEstoqueHandler.handle for each domain event', async () => {
    const { sut, getCompraRepositoryStub, createLancamentoEstoqueHandlerStub } = makeSut()
    const item = new CompraItemEntity(mockCompraItemProps({ idProduto: 1, quantidade: 5 }))
    const compraMock = new CompraEntity(mockCompraProps({ id: params.idCompra, itens: [item] }))
    const mockEvent = new EntradaEstoqueDomainEvent(item.idProduto, params.idLocalEstoque, item.quantidade)

    jest.spyOn(getCompraRepositoryStub, 'findById').mockResolvedValue(compraMock)
    jest.spyOn(compraMock, 'itens', 'get').mockReturnValue([item])
    jest.spyOn(item, 'pullDomainEvents').mockReturnValue([mockEvent])

    const handleSpy = jest.spyOn(createLancamentoEstoqueHandlerStub, 'handle')

    await sut.execute(params)

    expect(handleSpy).toHaveBeenCalledWith(mockEvent)
  })
  test('Should throw if UpdateCompraRepository throws', async () => {
    const { sut, updateCompraRepositoryStub } = makeSut()
    jest.spyOn(updateCompraRepositoryStub, 'update').mockImplementationOnce(throwError)
    const promise = sut.execute(params)
    await expect(promise).rejects.toThrow()
  })
  test('Should call UpdateCompraRepository with updated compra', async () => {
    const { sut, getCompraRepositoryStub, updateCompraRepositoryStub } = makeSut()
    const compraMock = new CompraEntity(mockCompraProps({ id: params.idCompra }))
    jest.spyOn(getCompraRepositoryStub, 'findById').mockResolvedValue(compraMock)
    const updateSpy = jest.spyOn(updateCompraRepositoryStub, 'update')

    await sut.execute(params)

    expect(updateSpy).toHaveBeenCalledWith(compraMock, compraMock.id)
  })
})
