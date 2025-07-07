import { faker } from '@faker-js/faker'
import { throwError } from '@/domain/errors/mock-shared'
import { NotFoundError } from '@/domain/errors/not-found-error'
import { type DeactivateUnidadeMedida } from '@/domain/protocols/module-estoque/unidade-medida'
import { type GetUnidadeMedidaRepository } from '@/application/protocols/unidade-medida/get-unidade-medida-repository'
import { type UpdateUnidadeMedidaRepository } from '@/application/protocols/unidade-medida/update-unidade-medida-repository'
import { mockGetUnidadeMedidaRepository, mockUpdateUnidadeMedidaRepository } from '@/application/mocks'
import { DeactivateUnidadeMedidaUsecase } from '@/application/usecases/module-estoque/unidade-medida/deactivate-unidade-medida-usecase'
import { UnidadeMedidaEntity } from '@/domain/entities/module-estoque/unidade-medida.entity'
import { mockUnidadeMedidaProps } from '@/domain/mocks'

type SutType = {
  sut: DeactivateUnidadeMedida
  getUnidadeMedidaRepositoryStub: GetUnidadeMedidaRepository
  updateUnidadeMedidaRepositoryStub: UpdateUnidadeMedidaRepository
}
const makeSut = (): SutType => {
  const getUnidadeMedidaRepositoryStub = mockGetUnidadeMedidaRepository()
  const updateUnidadeMedidaRepositoryStub = mockUpdateUnidadeMedidaRepository()
  const sut = new DeactivateUnidadeMedidaUsecase(getUnidadeMedidaRepositoryStub, updateUnidadeMedidaRepositoryStub)
  return {
    sut, getUnidadeMedidaRepositoryStub, updateUnidadeMedidaRepositoryStub
  }
}
describe('DeactivateUnidadeMedidaUsecase', () => {
  let params: string
  beforeEach(() => {
    params = faker.string.alpha({ length: { min: 2, max: 2 } })
  })
  test('Should call GetUnidadeMedidaRepository with correctly values', async () => {
    const { sut, getUnidadeMedidaRepositoryStub } = makeSut()
    const spyGet = jest.spyOn(getUnidadeMedidaRepositoryStub, 'findByCodigo')
    await sut.execute(params)
    expect(spyGet).toHaveBeenCalledWith(params)
  })
  test('Should throw NotFound error if GetUnidadeMedidaRepository returns null', async () => {
    const { sut, getUnidadeMedidaRepositoryStub } = makeSut()
    jest.spyOn(getUnidadeMedidaRepositoryStub, 'findByCodigo').mockResolvedValueOnce(null)
    const response = sut.execute(params)
    await expect(response).rejects.toThrow(NotFoundError)
    await expect(response).rejects.toThrow(`UnidadeMedida not found using CODIGO ${params}`)
  })
  test('Should throw if GetUnidadeMedidaRepository throws', async () => {
    const { sut, getUnidadeMedidaRepositoryStub } = makeSut()
    jest.spyOn(getUnidadeMedidaRepositoryStub, 'findByCodigo').mockImplementationOnce(throwError)
    const promise = sut.execute(params)
    await expect(promise).rejects.toThrow()
  })
  test('Should call UpdateUnidadeMedidaRepository with correct values', async () => {
    const mockUnidadeMedidaEntity = new UnidadeMedidaEntity(mockUnidadeMedidaProps({ codigo: params }))
    const { sut, getUnidadeMedidaRepositoryStub, updateUnidadeMedidaRepositoryStub } = makeSut()
    jest.spyOn(getUnidadeMedidaRepositoryStub, 'findByCodigo').mockReturnValueOnce(Promise.resolve(mockUnidadeMedidaEntity))
    const spyUpdate = jest.spyOn(updateUnidadeMedidaRepositoryStub, 'update')
    await sut.execute(params)
    expect(spyUpdate).toHaveBeenCalledWith(
      expect.objectContaining({
        codigo: params,
        active: false
      }),
      params
    )
  })
  test('Should throw if UpdateUnidadeMedidaRepository throws', async () => {
    const { sut, updateUnidadeMedidaRepositoryStub } = makeSut()
    jest.spyOn(updateUnidadeMedidaRepositoryStub, 'update').mockImplementationOnce(throwError)
    const promise = sut.execute(params)
    await expect(promise).rejects.toThrow()
  })
  test('Should inactive a UnidadeMedidaEntity on success', async () => {
    const { sut } = makeSut()
    const entity = await sut.execute(params)
    expect(entity.codigo).toBeDefined()
    expect(entity.codigo).toBe(params)
    expect(entity.active).toBe(false)
    expect(entity.deletedAt).not.toBeNull()
  })
})
