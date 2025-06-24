import { faker } from '@faker-js/faker'
import { EntityValidationError } from '@/domain/errors/validation-error'
import { NotFoundError } from '@/domain/errors/not-found-error'
import { throwError } from '@/domain/errors/mock-shared'
import { type UpdateNaturezaOperacao } from '@/domain/protocols/module-common/natureza-operacao/update-natureza-operacao'
import { type GetNaturezaOperacaoRepository } from '@/application/protocols/natureza-operacao/get-natureza-operacao-repository'
import { type UpdateNaturezaOperacaoRepository } from '@/application/protocols/natureza-operacao/update-natureza-operacao-repository'
import { mockGetNaturezaOperacaoRepository, mockUpdateNaturezaOperacaoRepository } from '@/application/mocks'
import { UpdateNaturezaOperacaoUsecase } from '@/application/usecases/module-common/natureza-operacao/update-natureza-operacao-usecase'
import { type InputUpdateNaturezaOperacaoDto } from '@/domain/dtos/module-common/natureza-operacao-dtos'
import { NaturezaOperacaoEntity } from '@/domain/entities/module-common/natureza-operacao.entity'
import { mockNaturezaOperacaoProps } from '@/domain/mocks'

type SutType = {
  sut: UpdateNaturezaOperacao
  getNaturezaOperacaoRepositoryStub: GetNaturezaOperacaoRepository
  updateNaturezaOperacaoRepositoryStub: UpdateNaturezaOperacaoRepository
}
const makeSut = (): SutType => {
  const getNaturezaOperacaoRepositoryStub = mockGetNaturezaOperacaoRepository()
  const updateNaturezaOperacaoRepositoryStub = mockUpdateNaturezaOperacaoRepository()
  const sut = new UpdateNaturezaOperacaoUsecase(getNaturezaOperacaoRepositoryStub, updateNaturezaOperacaoRepositoryStub)
  return {
    sut, getNaturezaOperacaoRepositoryStub, updateNaturezaOperacaoRepositoryStub
  }
}
describe('UpdateNaturezaOperacaoUsecase', () => {
  let params: InputUpdateNaturezaOperacaoDto
  beforeEach(() => {
    params = {
      id: faker.number.int(),
      descricao: faker.person.firstName(),
      cfop: faker.string.alpha({ length: { min: 4, max: 4 } })
    }
  })
  test('Should call GetNaturezaOperacaoRepository with correctly values', async () => {
    const { sut, getNaturezaOperacaoRepositoryStub } = makeSut()
    const spyGet = jest.spyOn(getNaturezaOperacaoRepositoryStub, 'findById')
    await sut.execute(params)
    expect(spyGet).toHaveBeenCalledWith(params.id)
  })
  test('Should throw NotFound error if GetNaturezaOperacaoRepository returns null', async () => {
    const { sut, getNaturezaOperacaoRepositoryStub } = makeSut()
    jest.spyOn(getNaturezaOperacaoRepositoryStub, 'findById').mockResolvedValueOnce(null)
    const response = sut.execute(params)
    await expect(response).rejects.toThrow(NotFoundError)
    await expect(response).rejects.toThrow(`NaturezaOperacao not found using ID ${params.id}`)
  })
  test('Should throw if GetNaturezaOperacaoRepository throws', async () => {
    const { sut, getNaturezaOperacaoRepositoryStub } = makeSut()
    jest.spyOn(getNaturezaOperacaoRepositoryStub, 'findById').mockImplementationOnce(throwError)
    const promise = sut.execute(params)
    await expect(promise).rejects.toThrow()
  })
  test('Should throw if descricao was not provided', async () => {
    const { sut } = makeSut()
    const promise = sut.execute({ ...params, descricao: '' })
    await expect(promise).rejects.toThrow(EntityValidationError)
  })
  test('Should throw if cfop was not provided', async () => {
    const { sut } = makeSut()
    const promise = sut.execute({ ...params, cfop: '' })
    await expect(promise).rejects.toThrow(EntityValidationError)
  })
  test('Should call UpdateNaturezaOperacaoRepository with correct values', async () => {
    const { sut, getNaturezaOperacaoRepositoryStub, updateNaturezaOperacaoRepositoryStub } = makeSut()
    const mockNaturezaOperacaoEntity = new NaturezaOperacaoEntity(mockNaturezaOperacaoProps({ id: params.id }))
    jest.spyOn(getNaturezaOperacaoRepositoryStub, 'findById').mockReturnValueOnce(Promise.resolve(mockNaturezaOperacaoEntity))
    const spyUpdate = jest.spyOn(updateNaturezaOperacaoRepositoryStub, 'update')
    await sut.execute(params)
    expect(spyUpdate).toHaveBeenCalledWith(
      expect.objectContaining({
        id: params.id,
        descricao: params.descricao,
        cfop: params.cfop
      }),
      params.id
    )
  })
  test('Should throw if UpdateNaturezaOperacaoRepository throws', async () => {
    const { sut, updateNaturezaOperacaoRepositoryStub } = makeSut()
    jest.spyOn(updateNaturezaOperacaoRepositoryStub, 'update').mockImplementationOnce(throwError)
    const promise = sut.execute(params)
    await expect(promise).rejects.toThrow()
  })
  test('Should update a NaturezaOperacaoEntity on success', async () => {
    const { sut, getNaturezaOperacaoRepositoryStub } = makeSut()
    const mockEntity = new NaturezaOperacaoEntity(mockNaturezaOperacaoProps({ id: params.id }))
    mockEntity.update(params)
    jest.spyOn(getNaturezaOperacaoRepositoryStub, 'findById').mockReturnValueOnce(Promise.resolve(mockEntity))

    const entity = await sut.execute(params)
    expect(entity.id).toBeDefined()
    expect(entity.descricao).toEqual(params.descricao)
    expect(entity.cfop).toEqual(params.cfop)
  })
})
