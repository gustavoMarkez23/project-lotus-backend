import { type CreateGrupoRepository } from '@/application/protocols/grupo/create-grupo-repository'
import { type CreateGrupo } from '@/domain/protocols/module-estoque/grupo/create-grupo'
import { CreateGrupoUsecase } from '@/application/usecases/module-estoque/grupo/create-grupo-usecase'
import { mockCreateGrupoRepository } from '@/application/mocks'
import { EntityValidationError } from '@/domain/errors/validation-error'
import { mockGrupoProps } from '@/domain/mocks'
import { throwError } from '@/domain/errors/mock-shared'

type SutType = {
  sut: CreateGrupo
  createGrupoRepositoryStub: CreateGrupoRepository
}
const makeSut = (): SutType => {
  const createGrupoRepositoryStub = mockCreateGrupoRepository()
  const sut = new CreateGrupoUsecase(createGrupoRepositoryStub)
  return { sut, createGrupoRepositoryStub }
}
describe('CreateGrupoUsecase', () => {
  test('Should throw if description was not provided', async () => {
    const { sut } = makeSut()
    const promise = sut.execute({ description: '' })
    await expect(promise).rejects.toThrow(EntityValidationError)
  })
  test('Should call CreateGrupoRepository with correct params', async () => {
    const { sut, createGrupoRepositoryStub } = makeSut()
    const mockProps = mockGrupoProps({ id: null })
    const createSpy = jest.spyOn(createGrupoRepositoryStub, 'create')
    await sut.execute({ description: mockProps.description })
    expect(createSpy).toHaveBeenCalledWith(expect.objectContaining({
      description: mockProps.description
    }))
  })
  test('Should throw if CreateGrupoRepository throws', async () => {
    const { sut, createGrupoRepositoryStub } = makeSut()
    jest.spyOn(createGrupoRepositoryStub, 'create').mockImplementationOnce(throwError)
    const promise = sut.execute(mockGrupoProps({ id: null }))
    await expect(promise).rejects.toThrow()
  })
  test('Should create a GrupoEntity on success', async () => {
    const { sut } = makeSut()
    const mockProps = mockGrupoProps({ id: null })
    const entity = await sut.execute(mockProps)
    expect(entity.id).toBeDefined()
    expect(entity.description).toEqual(mockProps.description)
  })
})
