import { faker } from '@faker-js/faker'
import { mockMarcaProps } from '@/domain/mocks'
import { EntityValidationError } from '@/domain/errors/validation-error'
import { mockGetMarcaRepository, mockUpdateMarcaRepository } from '@/application/mocks'
import { NotFoundError } from '@/domain/errors/not-found-error'
import { throwError } from '@/domain/errors/mock-shared'
import { type UpdateMarca } from '@/domain/protocols/module-estoque/marca/update-marca'
import { type GetMarcaRepository } from '@/application/protocols/marca/get-marca-repository'
import { type UpdateMarcaRepository } from '@/application/protocols/marca/update-marca-repository'
import { UpdateMarcaUsecase } from '@/application/usecases/module-estoque/marca/update-marca-usecase'
import { type InputUpdateMarcaDto } from '@/domain/dtos/module-estoque/marca-dtos'
import { MarcaEntity } from '@/domain/entities/module-estoque/marca.entity'

type SutType = {
  sut: UpdateMarca
  getMarcaRepositoryStub: GetMarcaRepository
  updateMarcaRepositoryStub: UpdateMarcaRepository
}
const makeSut = (): SutType => {
  const getMarcaRepositoryStub = mockGetMarcaRepository()
  const updateMarcaRepositoryStub = mockUpdateMarcaRepository()
  const sut = new UpdateMarcaUsecase(getMarcaRepositoryStub, updateMarcaRepositoryStub)
  return {
    sut, getMarcaRepositoryStub, updateMarcaRepositoryStub
  }
}
describe('UpdateMarcaUsecase', () => {
  let params: InputUpdateMarcaDto
  beforeEach(() => {
    params = {
      id: faker.number.int(),
      descricao: faker.person.firstName()
    }
  })
  test('Should call GetMarcaRepository with correctly values', async () => {
    const { sut, getMarcaRepositoryStub } = makeSut()
    const spyGet = jest.spyOn(getMarcaRepositoryStub, 'findById')
    await sut.execute(params)
    expect(spyGet).toHaveBeenCalledWith(params.id)
  })
  test('Should throw NotFound error if GetMarcaRepository returns null', async () => {
    const { sut, getMarcaRepositoryStub } = makeSut()
    jest.spyOn(getMarcaRepositoryStub, 'findById').mockResolvedValueOnce(null)
    const response = sut.execute(params)
    await expect(response).rejects.toThrow(NotFoundError)
    await expect(response).rejects.toThrow(`Marca not found using ID ${params.id}`)
  })
  test('Should throw if GetMarcaRepository throws', async () => {
    const { sut, getMarcaRepositoryStub } = makeSut()
    jest.spyOn(getMarcaRepositoryStub, 'findById').mockImplementationOnce(throwError)
    const promise = sut.execute(params)
    await expect(promise).rejects.toThrow()
  })
  test('Should throw if descricao was not provided', async () => {
    const { sut } = makeSut()
    const promise = sut.execute({ ...params, descricao: '' })
    await expect(promise).rejects.toThrow(EntityValidationError)
  })
  test('Should call UpdateMarcaRepository with correct values', async () => {
    const { sut, getMarcaRepositoryStub, updateMarcaRepositoryStub } = makeSut()
    const mockMarcaEntity = new MarcaEntity(mockMarcaProps({ id: params.id }))
    jest.spyOn(getMarcaRepositoryStub, 'findById').mockReturnValueOnce(Promise.resolve(mockMarcaEntity))
    const spyUpdate = jest.spyOn(updateMarcaRepositoryStub, 'update')
    await sut.execute(params)
    expect(spyUpdate).toHaveBeenCalledWith(
      expect.objectContaining({
        id: params.id,
        descricao: params.descricao
      }),
      params.id
    )
  })
  test('Should throw if UpdateMarcaRepository throws', async () => {
    const { sut, updateMarcaRepositoryStub } = makeSut()
    jest.spyOn(updateMarcaRepositoryStub, 'update').mockImplementationOnce(throwError)
    const promise = sut.execute(params)
    await expect(promise).rejects.toThrow()
  })
  test('Should update a MarcaEntity on success', async () => {
    const { sut, getMarcaRepositoryStub } = makeSut()
    const mockEntity = new MarcaEntity(mockMarcaProps({ id: params.id }))
    mockEntity.update(params.descricao)
    jest.spyOn(getMarcaRepositoryStub, 'findById').mockReturnValueOnce(Promise.resolve(mockEntity))

    const entity = await sut.execute(params)
    expect(entity.id).toBeDefined()
    expect(entity.descricao).toEqual(params.descricao)
  })
})
