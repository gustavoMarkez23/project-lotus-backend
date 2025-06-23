import { faker } from '@faker-js/faker'
import { type InputUpdateGrupoDto } from '@/domain/dtos/module-estoque/grupo-dtos'
import { mockGrupoProps } from '@/domain/mocks'
import { type UpdateGrupo } from '@/domain/protocols/module-estoque/grupo/update-grupo'
import { EntityValidationError } from '@/domain/errors/validation-error'
import { type GetGrupoRepository } from '@/application/protocols/grupo/get-grupo-repository'
import { mockGetGrupoRepository, mockUpdateGrupoRepository } from '@/application/mocks'
import { NotFoundError } from '@/domain/errors/not-found-error'
import { GrupoEntity } from '@/domain/entities/module-estoque/grupo.entity'
import { throwError } from '@/domain/errors/mock-shared'
import { type UpdateGrupoRepository } from '@/application/protocols/grupo/update-grupo-repository'
import { UpdateGrupoUsecase } from '@/application/usecases/module-estoque/grupo/update-grupo-usecase'

type SutType = {
  sut: UpdateGrupo
  getGrupoRepositoryStub: GetGrupoRepository
  updateGrupoRepositoryStub: UpdateGrupoRepository
}
const makeSut = (): SutType => {
  const getGrupoRepositoryStub = mockGetGrupoRepository()
  const updateGrupoRepositoryStub = mockUpdateGrupoRepository()
  const sut = new UpdateGrupoUsecase(getGrupoRepositoryStub, updateGrupoRepositoryStub)
  return {
    sut, getGrupoRepositoryStub, updateGrupoRepositoryStub
  }
}
describe('UpdateGrupoUsecase', () => {
  let params: InputUpdateGrupoDto
  beforeEach(() => {
    params = {
      id: faker.number.int(),
      descricao: faker.person.firstName()
    }
  })
  test('Should call GetGrupoRepository with correctly values', async () => {
    const { sut, getGrupoRepositoryStub } = makeSut()
    const spyGet = jest.spyOn(getGrupoRepositoryStub, 'findById')
    await sut.execute(params)
    expect(spyGet).toHaveBeenCalledWith(params.id)
  })
  test('Should throw NotFound error if GetGrupoRepository returns null', async () => {
    const { sut, getGrupoRepositoryStub } = makeSut()
    jest.spyOn(getGrupoRepositoryStub, 'findById').mockResolvedValueOnce(null)
    const response = sut.execute(params)
    await expect(response).rejects.toThrow(NotFoundError)
    await expect(response).rejects.toThrow(`Grupo not found using ID ${params.id}`)
  })
  test('Should throw if GetGrupoRepository throws', async () => {
    const { sut, getGrupoRepositoryStub } = makeSut()
    jest.spyOn(getGrupoRepositoryStub, 'findById').mockImplementationOnce(throwError)
    const promise = sut.execute(params)
    await expect(promise).rejects.toThrow()
  })
  test('Should throw if descricao was not provided', async () => {
    const { sut } = makeSut()
    const promise = sut.execute({ ...params, descricao: '' })
    await expect(promise).rejects.toThrow(EntityValidationError)
  })
  test('Should call UpdateGrupoRepository with correct values', async () => {
    const { sut, getGrupoRepositoryStub, updateGrupoRepositoryStub } = makeSut()
    const mockGrupoEntity = new GrupoEntity(mockGrupoProps({ id: params.id }))
    jest.spyOn(getGrupoRepositoryStub, 'findById').mockReturnValueOnce(Promise.resolve(mockGrupoEntity))
    const spyUpdate = jest.spyOn(updateGrupoRepositoryStub, 'update')
    await sut.execute(params)
    expect(spyUpdate).toHaveBeenCalledWith(
      expect.objectContaining({
        id: params.id,
        descricao: params.descricao
      }),
      params.id
    )
  })
  test('Should throw if UpdateGrupoRepository throws', async () => {
    const { sut, updateGrupoRepositoryStub } = makeSut()
    jest.spyOn(updateGrupoRepositoryStub, 'update').mockImplementationOnce(throwError)
    const promise = sut.execute(params)
    await expect(promise).rejects.toThrow()
  })
  test('Should update a GrupoEntity on success', async () => {
    const { sut, getGrupoRepositoryStub } = makeSut()
    const mockEntity = new GrupoEntity(mockGrupoProps({ id: params.id }))
    mockEntity.update(params.descricao)
    jest.spyOn(getGrupoRepositoryStub, 'findById').mockReturnValueOnce(Promise.resolve(mockEntity))

    const entity = await sut.execute(params)
    expect(entity.id).toBeDefined()
    expect(entity.descricao).toEqual(params.descricao)
  })
})
