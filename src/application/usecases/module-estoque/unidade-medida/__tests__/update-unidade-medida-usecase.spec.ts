import { faker } from '@faker-js/faker'
import { EntityValidationError } from '@/domain/errors/validation-error'
import { mockGetUnidadeMedidaRepository, mockUpdateUnidadeMedidaRepository } from '@/application/mocks'
import { NotFoundError } from '@/domain/errors/not-found-error'
import { throwError } from '@/domain/errors/mock-shared'
import { type UpdateUnidadeMedida } from '@/domain/protocols/module-estoque/unidade-medida/update-unidade-medida'
import { type GetUnidadeMedidaRepository } from '@/application/protocols/unidade-medida/get-unidade-medida-repository'
import { type UpdateUnidadeMedidaRepository } from '@/application/protocols/unidade-medida/update-unidade-medida-repository'
import { UpdateUnidadeMedidaUsecase } from '@/application/usecases/module-estoque/unidade-medida/update-unidade-medida-usecase'
import { type InputUpdateUnidadeMedidaDto } from '@/domain/dtos/module-estoque/unidade-medida-dtos'
import { UnidadeMedidaEntity } from '@/domain/entities/module-estoque/unidade-medida.entity'
import { mockUnidadeMedidaProps } from '@/domain/mocks'

type SutType = {
  sut: UpdateUnidadeMedida
  getUnidadeMedidaRepositoryStub: GetUnidadeMedidaRepository
  updateUnidadeMedidaRepositoryStub: UpdateUnidadeMedidaRepository
}
const makeSut = (): SutType => {
  const getUnidadeMedidaRepositoryStub = mockGetUnidadeMedidaRepository()
  const updateUnidadeMedidaRepositoryStub = mockUpdateUnidadeMedidaRepository()
  const sut = new UpdateUnidadeMedidaUsecase(getUnidadeMedidaRepositoryStub, updateUnidadeMedidaRepositoryStub)
  return {
    sut, getUnidadeMedidaRepositoryStub, updateUnidadeMedidaRepositoryStub
  }
}
describe('UpdateUnidadeMedidaUsecase', () => {
  let params: InputUpdateUnidadeMedidaDto
  beforeEach(() => {
    params = {
      codigo: faker.string.alpha({ length: { min: 2, max: 2 } }),
      descricao: faker.person.firstName()
    }
  })
  test('Should call GetUnidadeMedidaRepository with correctly values', async () => {
    const { sut, getUnidadeMedidaRepositoryStub } = makeSut()
    const spyGet = jest.spyOn(getUnidadeMedidaRepositoryStub, 'findByCodigo')
    await sut.execute(params)
    expect(spyGet).toHaveBeenCalledWith(params.codigo)
  })
  test('Should throw NotFound error if GetUnidadeMedidaRepository returns null', async () => {
    const { sut, getUnidadeMedidaRepositoryStub } = makeSut()
    jest.spyOn(getUnidadeMedidaRepositoryStub, 'findByCodigo').mockResolvedValueOnce(null)
    const response = sut.execute(params)
    await expect(response).rejects.toThrow(NotFoundError)
    await expect(response).rejects.toThrow(`UnidadeMedida not found using CODIGO ${params.codigo}`)
  })
  test('Should throw if GetUnidadeMedidaRepository throws', async () => {
    const { sut, getUnidadeMedidaRepositoryStub } = makeSut()
    jest.spyOn(getUnidadeMedidaRepositoryStub, 'findByCodigo').mockImplementationOnce(throwError)
    const promise = sut.execute(params)
    await expect(promise).rejects.toThrow()
  })
  test('Should throw if descricao was not provided', async () => {
    const { sut } = makeSut()
    const promise = sut.execute({ ...params, descricao: '' })
    await expect(promise).rejects.toThrow(EntityValidationError)
  })
  test('Should call UpdateUnidadeMedidaRepository with correct values', async () => {
    const { sut, getUnidadeMedidaRepositoryStub, updateUnidadeMedidaRepositoryStub } = makeSut()
    const mockUnidadeMedidaEntity = new UnidadeMedidaEntity(mockUnidadeMedidaProps({ codigo: params.codigo }))
    jest.spyOn(getUnidadeMedidaRepositoryStub, 'findByCodigo').mockReturnValueOnce(Promise.resolve(mockUnidadeMedidaEntity))
    const spyUpdate = jest.spyOn(updateUnidadeMedidaRepositoryStub, 'update')
    await sut.execute(params)
    expect(spyUpdate).toHaveBeenCalledWith(
      expect.objectContaining({
        codigo: params.codigo,
        descricao: params.descricao
      }),
      params.codigo
    )
  })
  test('Should throw if UpdateUnidadeMedidaRepository throws', async () => {
    const { sut, updateUnidadeMedidaRepositoryStub } = makeSut()
    jest.spyOn(updateUnidadeMedidaRepositoryStub, 'update').mockImplementationOnce(throwError)
    const promise = sut.execute(params)
    await expect(promise).rejects.toThrow()
  })
  test('Should update a UnidadeMedidaEntity on success', async () => {
    const { sut, getUnidadeMedidaRepositoryStub } = makeSut()
    const mockEntity = new UnidadeMedidaEntity(mockUnidadeMedidaProps({ codigo: params.codigo }))
    mockEntity.update(params.descricao)
    jest.spyOn(getUnidadeMedidaRepositoryStub, 'findByCodigo').mockReturnValueOnce(Promise.resolve(mockEntity))

    const entity = await sut.execute(params)
    expect(entity.codigo).toBeDefined()
    expect(entity.descricao).toEqual(params.descricao)
  })
})
