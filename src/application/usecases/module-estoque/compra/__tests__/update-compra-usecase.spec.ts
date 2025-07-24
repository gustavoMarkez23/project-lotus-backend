import { faker } from '@faker-js/faker'
import { mockGetCompraRespository, mockUpdateCompraRepository } from '@/application/mocks'
import { type GetCompraRepository } from '@/application/protocols/compra/get-compra-repository'
import { type UpdateCompra } from '@/domain/protocols/module-estoque/compra/update-compra'
import { UpdateCompraUsecase } from '@/application/usecases/module-estoque/compra/update-compra-usecase'
import { type InputUpdateCompraDto } from '@/domain/dtos/module-estoque/compra-dtos'
import { mockCompraEntity, mockCompraProps, mockInputUpdateCompraDto } from '@/domain/mocks'
import { throwError } from '@/domain/errors/mock-shared'
import { NotFoundError } from '@/domain/errors/not-found-error'
import { type UpdateCompraRepository } from '@/application/protocols/compra/update-compra-repository'
import { CompraEntity } from '@/domain/entities/module-estoque/compra.entity'
import { MetodoPagamento } from '@/domain/enums/metodo-pagamento.enum'

type SutType = {
  sut: UpdateCompra
  getCompraRepositoryStub: GetCompraRepository
  updateCompraRepositoryStub: UpdateCompraRepository
}
const makeSut = (): SutType => {
  const getCompraRepositoryStub = mockGetCompraRespository()
  const updateCompraRepositoryStub = mockUpdateCompraRepository()
  const sut = new UpdateCompraUsecase(getCompraRepositoryStub, updateCompraRepositoryStub)
  return {
    sut, getCompraRepositoryStub, updateCompraRepositoryStub
  }
}

describe('UpdateCompraUsecase', () => {
  let params: InputUpdateCompraDto
  let mockId: number
  beforeEach(() => {
    mockId = faker.number.int()
    params = mockInputUpdateCompraDto(mockId)
  })
  test('Should call GetCompraRepository with correct params', async () => {
    const { sut, getCompraRepositoryStub } = makeSut()
    const findByIdSpy = jest.spyOn(getCompraRepositoryStub, 'findById')
    await sut.execute(params)
    expect(findByIdSpy).toHaveBeenCalledWith(mockId)
  })
  test('Should throw if GetCompraRepository throws', async () => {
    const { sut, getCompraRepositoryStub } = makeSut()
    jest.spyOn(getCompraRepositoryStub, 'findById').mockImplementationOnce(throwError)
    const promise = sut.execute(params)
    await expect(promise).rejects.toThrow()
  })
  test('Should throw Notfound if Compra does not exist', async () => {
    const { sut, getCompraRepositoryStub } = makeSut()
    jest.spyOn(getCompraRepositoryStub, 'findById').mockResolvedValue(null)
    const promise = sut.execute(params)
    await expect(promise).rejects.toThrow(new NotFoundError(`Compra not found using ID ${mockId}`))
  })
  test('Should call cancelar on CompraEntity', async () => {
    const { sut, getCompraRepositoryStub } = makeSut()
    const compraMock = mockCompraEntity()
    const updateSpy = jest.spyOn(compraMock, 'update')
    jest.spyOn(getCompraRepositoryStub, 'findById').mockResolvedValue(compraMock)
    await sut.execute(params)

    const { id, ...data } = params
    expect(updateSpy).toHaveBeenCalledWith(data)
  })
  test('Should call UpdateCompraRepository with correct value', async () => {
    const { sut, getCompraRepositoryStub, updateCompraRepositoryStub } = makeSut()
    const compraMock = new CompraEntity(mockCompraProps({}))
    jest.spyOn(getCompraRepositoryStub, 'findById').mockResolvedValue(compraMock)
    const updateSpy = jest.spyOn(updateCompraRepositoryStub, 'update')
    await sut.execute(params)
    expect(updateSpy).toHaveBeenCalledWith(compraMock, params.id)
  })
  test('Should throw if UpdateCompraRepository throws', async () => {
    const { sut, updateCompraRepositoryStub } = makeSut()
    jest.spyOn(updateCompraRepositoryStub, 'update').mockImplementationOnce(throwError)
    const promise = sut.execute(params)
    await expect(promise).rejects.toThrow()
  })
  test('Should return updated compra on success', async () => {
    const { sut } = makeSut()
    const entity = await sut.execute({ ...params, metodoPagamento: MetodoPagamento.PRAZO })
    expect(entity.id).toBe(params.id)
    expect(entity.metodoPagamento).toBe(MetodoPagamento.PRAZO)
  })
})
