import { type CreateGrupoRepository } from '@/application/protocols/grupo/create-grupo-repository'
import { type CreateGrupo } from '@/domain/protocols/module-estoque/grupo/create-grupo'
import { CreateGrupoUsecase } from '@/application/usecases/module-estoque/grupo/create-grupo-usecase'
import { mockCreateGrupoRepository } from '@/application/mocks'
import { EntityValidationError } from '@/domain/errors/validation-error'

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
})
