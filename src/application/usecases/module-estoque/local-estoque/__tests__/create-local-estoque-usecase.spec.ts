import { mockCreateLocalEstoqueRepository } from '@/application/mocks'
import { EntityValidationError } from '@/domain/errors/validation-error'
import { mockLocalEstoqueProps } from '@/domain/mocks'
import { throwError } from '@/domain/errors/mock-shared'
import { type CreateLocalEstoque } from '@/domain/protocols/module-estoque/local-estoque/create-local-estoque'
import { type CreateLocalEstoqueRepository } from '@/application/protocols/local-estoque/create-local-estoque-repository'
import { CreateLocalEstoqueUsecase } from '../create-local-estoque-usecase'

type SutType = {
  sut: CreateLocalEstoque
  createLocalEstoqueRepositoryStub: CreateLocalEstoqueRepository
}
const makeSut = (): SutType => {
  const createLocalEstoqueRepositoryStub = mockCreateLocalEstoqueRepository()
  const sut = new CreateLocalEstoqueUsecase(createLocalEstoqueRepositoryStub)
  return { sut, createLocalEstoqueRepositoryStub }
}
describe('CreateLocalEstoqueUsecase', () => {
  test('Should throw if descricao was not provided', async () => {
    const { sut } = makeSut()
    const promise = sut.execute({ descricao: '' })
    await expect(promise).rejects.toThrow(EntityValidationError)
  })
  test('Should call CreateLocalEstoqueRepository with correct params', async () => {
    const { sut, createLocalEstoqueRepositoryStub } = makeSut()
    const mockProps = mockLocalEstoqueProps({ id: null })
    const createSpy = jest.spyOn(createLocalEstoqueRepositoryStub, 'create')
    await sut.execute({ descricao: mockProps.descricao })
    expect(createSpy).toHaveBeenCalledWith(expect.objectContaining({
      descricao: mockProps.descricao
    }))
  })
  test('Should throw if CreateLocalEstoqueRepository throws', async () => {
    const { sut, createLocalEstoqueRepositoryStub } = makeSut()
    jest.spyOn(createLocalEstoqueRepositoryStub, 'create').mockImplementationOnce(throwError)
    const promise = sut.execute(mockLocalEstoqueProps({ id: null }))
    await expect(promise).rejects.toThrow()
  })
  test('Should create a LocalEstoqueEntity on success', async () => {
    const { sut } = makeSut()
    const mockProps = mockLocalEstoqueProps({ id: null })
    const entity = await sut.execute(mockProps)
    expect(entity.id).toBeDefined()
    expect(entity.descricao).toEqual(mockProps.descricao)
  })
})
