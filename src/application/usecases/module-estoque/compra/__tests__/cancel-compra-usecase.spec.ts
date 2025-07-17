import { faker } from '@faker-js/faker'
import { throwError } from '@/domain/errors/mock-shared'
import { NotFoundError } from '@/domain/errors/not-found-error'
import { mockCompraEntity, mockCompraProps } from '@/domain/mocks'
import { mockGetCompraRespository, mockUpdateCompraRepository } from '@/application/mocks'
import { type GetCompraRepository } from '@/application/protocols/compra/get-compra-repository'
import { type UpdateCompraRepository } from '@/application/protocols/compra/update-compra-repository'
import { type CancelCompra } from '@/domain/protocols/module-estoque/compra/cancel-compra'
import { CompraEntity } from '@/domain/entities/module-estoque/compra.entity'
import { CancelCompraUsecase } from '@/application/usecases/module-estoque/compra/cancel-compra-usecase'
import { SituacaoCompra } from '@/domain/enums/situacao-compra.enum'

type SutType = {
  sut: CancelCompra
  getCompraRepositoryStub: GetCompraRepository
  updateCompraRepositoryStub: UpdateCompraRepository
}
const makeSut = (): SutType => {
  const getCompraRepositoryStub = mockGetCompraRespository()
  const updateCompraRepositoryStub = mockUpdateCompraRepository()
  const sut = new CancelCompraUsecase(getCompraRepositoryStub, updateCompraRepositoryStub)

  return {
    sut,
    getCompraRepositoryStub,
    updateCompraRepositoryStub
  }
}
describe('CancelCompraUsecase', () => {
  let params: number
  beforeEach(() => {
    params = faker.number.int()
  })
  test('Should call GetCompraRepository with correct value', async () => {
    const { sut, getCompraRepositoryStub } = makeSut()
    const findByIdSpy = jest.spyOn(getCompraRepositoryStub, 'findById')
    await sut.execute(params)
    expect(findByIdSpy).toHaveBeenCalledWith(params)
  })
  test('Should throw Notfound if Compra does not exist', async () => {
    const { sut, getCompraRepositoryStub } = makeSut()
    jest.spyOn(getCompraRepositoryStub, 'findById').mockResolvedValue(null)
    const promise = sut.execute(params)
    await expect(promise).rejects.toThrow(new NotFoundError(`Compra not found using ID ${params}`))
  })
  test('Should throw if GetCompraRepository throws', async () => {
    const { sut, getCompraRepositoryStub } = makeSut()
    jest.spyOn(getCompraRepositoryStub, 'findById').mockImplementationOnce(throwError)
    const promise = sut.execute(params)
    await expect(promise).rejects.toThrow()
  })
  test('Should call cancelar on CompraEntity', async () => {
    const { sut, getCompraRepositoryStub } = makeSut()
    const compraMock = mockCompraEntity()
    const cancelarSpy = jest.spyOn(compraMock, 'cancelar')
    jest.spyOn(getCompraRepositoryStub, 'findById').mockResolvedValue(compraMock)
    await sut.execute(params)

    expect(cancelarSpy).toHaveBeenCalled()
  })
  test('Should call UpdateCompraRepository with correct value', async () => {
    const { sut, getCompraRepositoryStub, updateCompraRepositoryStub } = makeSut()
    const compraMock = new CompraEntity(mockCompraProps({ id: params }))
    jest.spyOn(getCompraRepositoryStub, 'findById').mockResolvedValue(compraMock)
    const updateSpy = jest.spyOn(updateCompraRepositoryStub, 'update')
    await sut.execute(params)
    expect(updateSpy).toHaveBeenCalledWith(compraMock, params)
  })
  test('Should throw if UpdateCompraRepository throws', async () => {
    const { sut, updateCompraRepositoryStub } = makeSut()
    jest.spyOn(updateCompraRepositoryStub, 'update').mockImplementationOnce(throwError)
    const promise = sut.execute(params)
    await expect(promise).rejects.toThrow()
  })
  test('Should return canceled compra on success', async () => {
    const { sut } = makeSut()
    const entity = await sut.execute(params)
    expect(entity.id).toBe(params)
    expect(entity.situacao).toBe(SituacaoCompra.CANCELADA)
  })
})
