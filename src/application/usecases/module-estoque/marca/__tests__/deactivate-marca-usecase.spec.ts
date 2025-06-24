import { mockGetMarcaRepository, mockUpdateMarcaRepository } from '@/application/mocks'
import { throwError } from '@/domain/errors/mock-shared'
import { NotFoundError } from '@/domain/errors/not-found-error'
import { faker } from '@faker-js/faker'
import { type DeactivateMarca } from '@/domain/protocols/module-estoque/marca/deactivate-marca'
import { type GetMarcaRepository } from '@/application/protocols/marca/get-marca-repository'
import { type UpdateMarcaRepository } from '@/application/protocols/marca/update-marca-repository'
import { DeactivateMarcaUsecase } from '@/application/usecases/module-estoque/marca/deactivate-marca-usecase'
import { MarcaEntity } from '@/domain/entities/module-estoque/marca.entity'
import { mockMarcaProps } from '@/domain/mocks'

type SutType = {
  sut: DeactivateMarca
  getMarcaRepositoryStub: GetMarcaRepository
  updateMarcaRepositoryStub: UpdateMarcaRepository
}
const makeSut = (): SutType => {
  const getMarcaRepositoryStub = mockGetMarcaRepository()
  const updateMarcaRepositoryStub = mockUpdateMarcaRepository()
  const sut = new DeactivateMarcaUsecase(getMarcaRepositoryStub, updateMarcaRepositoryStub)
  return {
    sut, getMarcaRepositoryStub, updateMarcaRepositoryStub
  }
}
describe('DeactivateMarcaUsecase', () => {
  let params: number
  beforeEach(() => {
    params = faker.number.int()
  })
  test('Should call GetMarcaRepository with correctly values', async () => {
    const { sut, getMarcaRepositoryStub } = makeSut()
    const spyGet = jest.spyOn(getMarcaRepositoryStub, 'findById')
    await sut.execute(params)
    expect(spyGet).toHaveBeenCalledWith(params)
  })
  test('Should throw NotFound error if GetMarcaRepository returns null', async () => {
    const { sut, getMarcaRepositoryStub } = makeSut()
    jest.spyOn(getMarcaRepositoryStub, 'findById').mockResolvedValueOnce(null)
    const response = sut.execute(params)
    await expect(response).rejects.toThrow(NotFoundError)
    await expect(response).rejects.toThrow(`Marca not found using ID ${params}`)
  })
  test('Should throw if GetMarcaRepository throws', async () => {
    const { sut, getMarcaRepositoryStub } = makeSut()
    jest.spyOn(getMarcaRepositoryStub, 'findById').mockImplementationOnce(throwError)
    const promise = sut.execute(params)
    await expect(promise).rejects.toThrow()
  })
  test('Should call UpdateMarcaRepository with correct values', async () => {
    const mockMarcaEntity = new MarcaEntity(mockMarcaProps({ id: params }))
    const { sut, getMarcaRepositoryStub, updateMarcaRepositoryStub } = makeSut()
    jest.spyOn(getMarcaRepositoryStub, 'findById').mockReturnValueOnce(Promise.resolve(mockMarcaEntity))
    const spyUpdate = jest.spyOn(updateMarcaRepositoryStub, 'update')
    await sut.execute(params)
    expect(spyUpdate).toHaveBeenCalledWith(
      expect.objectContaining({
        id: params,
        active: false
      }),
      params
    )
  })
  test('Should throw if UpdateMarcaRepository throws', async () => {
    const { sut, updateMarcaRepositoryStub } = makeSut()
    jest.spyOn(updateMarcaRepositoryStub, 'update').mockImplementationOnce(throwError)
    const promise = sut.execute(params)
    await expect(promise).rejects.toThrow()
  })
  test('Should inactive a MarcaEntity on success', async () => {
    const { sut } = makeSut()
    const entity = await sut.execute(params)
    expect(entity.id).toBeDefined()
    expect(entity.active).toBe(false)
    expect(entity.deletedAt).not.toBeNull()
  })
})
