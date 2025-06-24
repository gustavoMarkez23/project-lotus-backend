import { mockGetGrupoRepository, mockUpdateGrupoRepository } from '@/application/mocks'
import { type GetGrupoRepository } from '@/application/protocols/grupo/get-grupo-repository'
import { type UpdateGrupoRepository } from '@/application/protocols/grupo/update-grupo-repository'
import { GrupoEntity } from '@/domain/entities/module-estoque/grupo.entity'
import { throwError } from '@/domain/errors/mock-shared'
import { NotFoundError } from '@/domain/errors/not-found-error'
import { mockGrupoProps } from '@/domain/mocks'
import { type DeactivateGrupo } from '@/domain/protocols/module-estoque/grupo/deactivate-grupo'
import { faker } from '@faker-js/faker'
import { DeactivateGrupoUsecase } from '@/application/usecases/module-estoque/grupo/deactivate-grupo-usecase'

type SutType = {
  sut: DeactivateGrupo
  getGrupoRepositoryStub: GetGrupoRepository
  updateGrupoRepositoryStub: UpdateGrupoRepository
}
const makeSut = (): SutType => {
  const getGrupoRepositoryStub = mockGetGrupoRepository()
  const updateGrupoRepositoryStub = mockUpdateGrupoRepository()
  const sut = new DeactivateGrupoUsecase(getGrupoRepositoryStub, updateGrupoRepositoryStub)
  return {
    sut, getGrupoRepositoryStub, updateGrupoRepositoryStub
  }
}
describe('DeactivateGrupoUsecase', () => {
  let params: number
  beforeEach(() => {
    params = faker.number.int()
  })
  test('Should call GetGrupoRepository with correctly values', async () => {
    const { sut, getGrupoRepositoryStub } = makeSut()
    const spyGet = jest.spyOn(getGrupoRepositoryStub, 'findById')
    await sut.execute(params)
    expect(spyGet).toHaveBeenCalledWith(params)
  })
  test('Should throw NotFound error if GetGrupoRepository returns null', async () => {
    const { sut, getGrupoRepositoryStub } = makeSut()
    jest.spyOn(getGrupoRepositoryStub, 'findById').mockResolvedValueOnce(null)
    const response = sut.execute(params)
    await expect(response).rejects.toThrow(NotFoundError)
    await expect(response).rejects.toThrow(`Grupo not found using ID ${params}`)
  })
  test('Should throw if GetGrupoRepository throws', async () => {
    const { sut, getGrupoRepositoryStub } = makeSut()
    jest.spyOn(getGrupoRepositoryStub, 'findById').mockImplementationOnce(throwError)
    const promise = sut.execute(params)
    await expect(promise).rejects.toThrow()
  })
  test('Should call UpdateGrupoRepository with correct values', async () => {
    const mockGrupoEntity = new GrupoEntity(mockGrupoProps({ id: params }))
    const { sut, getGrupoRepositoryStub, updateGrupoRepositoryStub } = makeSut()
    jest.spyOn(getGrupoRepositoryStub, 'findById').mockReturnValueOnce(Promise.resolve(mockGrupoEntity))
    const spyUpdate = jest.spyOn(updateGrupoRepositoryStub, 'update')
    await sut.execute(params)
    expect(spyUpdate).toHaveBeenCalledWith(
      expect.objectContaining({
        id: params,
        active: false
      }),
      params
    )
  })
  test('Should throw if UpdateGrupoRepository throws', async () => {
    const { sut, updateGrupoRepositoryStub } = makeSut()
    jest.spyOn(updateGrupoRepositoryStub, 'update').mockImplementationOnce(throwError)
    const promise = sut.execute(params)
    await expect(promise).rejects.toThrow()
  })
  test('Should inactive a GrupoEntity on success', async () => {
    const { sut } = makeSut()
    const grupoEntity = await sut.execute(params)
    expect(grupoEntity.id).toBeDefined()
    expect(grupoEntity.active).toBe(false)
    expect(grupoEntity.deletedAt).not.toBeNull()
  })
})
