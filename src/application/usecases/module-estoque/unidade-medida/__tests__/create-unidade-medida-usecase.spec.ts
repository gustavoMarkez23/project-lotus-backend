import { mockCreateUnidadeMedidaRepository } from '@/application/mocks/mocks-unidade-medida'
import { type CreateUnidadeMedidaRepository } from '@/application/protocols/unidade-medida/create-unidade-medida-repository'
import { type CreateUnidadeMedida } from '@/domain/protocols/module-estoque/unidade-medida/create-unidade-medida'
import { CreateUnidadeMedidaUsecase } from '@/application/usecases/module-estoque/unidade-medida/create-unidade-medida-usecase'
import { EntityValidationError } from '@/domain/errors/validation-error'
import { mockUnidadeMedidaProps } from '@/domain/mocks'
import { throwError } from '@/domain/errors/mock-shared'

type SutType = {
  sut: CreateUnidadeMedida
  createUnidadeMedidaRepositoryStub: CreateUnidadeMedidaRepository
}
const makeSut = (): SutType => {
  const createUnidadeMedidaRepositoryStub = mockCreateUnidadeMedidaRepository()
  const sut = new CreateUnidadeMedidaUsecase(createUnidadeMedidaRepositoryStub)
  return { sut, createUnidadeMedidaRepositoryStub }
}
describe('CreateUnidadeMedidaUsecase', () => {
  test('Should throw if description was not provided', async () => {
    const { sut } = makeSut()
    const promise = sut.execute({ description: '', id: 'any_id' })
    await expect(promise).rejects.toThrow(EntityValidationError)
  })
  test('Should throw if id was not provided', async () => {
    const { sut } = makeSut()
    const promise = sut.execute({ description: 'any_description', id: '' })
    await expect(promise).rejects.toThrow(EntityValidationError)
  })
  test('Should call CreateUnidadeMedidaRepository with correct params', async () => {
    const { sut, createUnidadeMedidaRepositoryStub } = makeSut()
    const mockProps = mockUnidadeMedidaProps({})
    const createSpy = jest.spyOn(createUnidadeMedidaRepositoryStub, 'create')
    await sut.execute({ description: mockProps.description, id: mockProps.id })
    expect(createSpy).toHaveBeenCalledWith(expect.objectContaining({
      description: mockProps.description,
      id: mockProps.id
    }))
  })
  test('Should throw if CreateUnidadeMedidaRepository throws', async () => {
    const { sut, createUnidadeMedidaRepositoryStub } = makeSut()
    jest.spyOn(createUnidadeMedidaRepositoryStub, 'create').mockImplementationOnce(throwError)
    const promise = sut.execute(mockUnidadeMedidaProps({}))
    await expect(promise).rejects.toThrow()
  })

  test('Should create a UnidadeMedidaEntity on success', async () => {
    const { sut } = makeSut()
    const mockProps = mockUnidadeMedidaProps({ })
    const entity = await sut.execute(mockProps)
    expect(entity.id).toBeDefined()
    expect(entity.id).toEqual(mockProps.id)
    expect(entity.description).toEqual(mockProps.description)
  })
})
