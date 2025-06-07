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
  test('Should throw if descricao was not provided', async () => {
    const { sut } = makeSut()
    const promise = sut.execute({ descricao: '', codigo: 'any_id' })
    await expect(promise).rejects.toThrow(EntityValidationError)
  })
  test('Should throw if id was not provided', async () => {
    const { sut } = makeSut()
    const promise = sut.execute({ descricao: 'any_descricao', codigo: '' })
    await expect(promise).rejects.toThrow(EntityValidationError)
  })
  test('Should call CreateUnidadeMedidaRepository with correct params', async () => {
    const { sut, createUnidadeMedidaRepositoryStub } = makeSut()
    const mockProps = mockUnidadeMedidaProps({})
    const createSpy = jest.spyOn(createUnidadeMedidaRepositoryStub, 'create')
    await sut.execute({ descricao: mockProps.descricao, codigo: mockProps.codigo })
    expect(createSpy).toHaveBeenCalledWith(expect.objectContaining({
      descricao: mockProps.descricao,
      codigo: mockProps.codigo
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
    expect(entity.codigo).toBeDefined()
    expect(entity.codigo).toEqual(mockProps.codigo)
    expect(entity.descricao).toEqual(mockProps.descricao)
  })
})
