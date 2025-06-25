import { mockGetNaturezaOperacaoRepository, mockUpdateNaturezaOperacaoRepository } from '@/application/mocks'
import { throwError } from '@/domain/errors/mock-shared'
import { NotFoundError } from '@/domain/errors/not-found-error'
import { mockNaturezaOperacaoProps } from '@/domain/mocks'
import { faker } from '@faker-js/faker'
import { type ActivateNaturezaOperacao } from '@/domain/protocols/module-common/natureza-operacao/activate-natureza-operacao'
import { type GetNaturezaOperacaoRepository } from '@/application/protocols/natureza-operacao/get-natureza-operacao-repository'
import { type UpdateNaturezaOperacaoRepository } from '@/application/protocols/natureza-operacao/update-natureza-operacao-repository'
import { ActivateNaturezaOperacaoUsecase } from '@/application/usecases/module-common/natureza-operacao/activate-natureza-operacao-usecase'
import { NaturezaOperacaoEntity } from '@/domain/entities/module-common/natureza-operacao.entity'

type SutType = {
  sut: ActivateNaturezaOperacao
  getNaturezaOperacaoRepositoryStub: GetNaturezaOperacaoRepository
  updateNaturezaOperacaoRepositoryStub: UpdateNaturezaOperacaoRepository
}
const makeSut = (): SutType => {
  const getNaturezaOperacaoRepositoryStub = mockGetNaturezaOperacaoRepository()
  const updateNaturezaOperacaoRepositoryStub = mockUpdateNaturezaOperacaoRepository()
  const sut = new ActivateNaturezaOperacaoUsecase(getNaturezaOperacaoRepositoryStub, updateNaturezaOperacaoRepositoryStub)
  return {
    sut, getNaturezaOperacaoRepositoryStub, updateNaturezaOperacaoRepositoryStub
  }
}
describe('DeactivateNaturezaOperacaoUsecase', () => {
  let params: number
  beforeEach(() => {
    params = faker.number.int()
  })
  test('Should call GetNaturezaOperacaoRepository with correctly values', async () => {
    const { sut, getNaturezaOperacaoRepositoryStub } = makeSut()
    const spyGet = jest.spyOn(getNaturezaOperacaoRepositoryStub, 'findById')
    await sut.execute(params)
    expect(spyGet).toHaveBeenCalledWith(params)
  })
  test('Should throw NotFound error if GetNaturezaOperacaoRepository returns null', async () => {
    const { sut, getNaturezaOperacaoRepositoryStub } = makeSut()
    jest.spyOn(getNaturezaOperacaoRepositoryStub, 'findById').mockResolvedValueOnce(null)
    const response = sut.execute(params)
    await expect(response).rejects.toThrow(NotFoundError)
    await expect(response).rejects.toThrow(`NaturezaOperacao not found using ID ${params}`)
  })
  test('Should throw if GetNaturezaOperacaoRepository throws', async () => {
    const { sut, getNaturezaOperacaoRepositoryStub } = makeSut()
    jest.spyOn(getNaturezaOperacaoRepositoryStub, 'findById').mockImplementationOnce(throwError)
    const promise = sut.execute(params)
    await expect(promise).rejects.toThrow()
  })
  test('Should call UpdateNaturezaOperacaoRepository with correct values', async () => {
    const mockNaturezaOperacaoEntity = new NaturezaOperacaoEntity(mockNaturezaOperacaoProps({ id: params }))
    const { sut, getNaturezaOperacaoRepositoryStub, updateNaturezaOperacaoRepositoryStub } = makeSut()
    jest.spyOn(getNaturezaOperacaoRepositoryStub, 'findById').mockReturnValueOnce(Promise.resolve(mockNaturezaOperacaoEntity))
    const spyUpdate = jest.spyOn(updateNaturezaOperacaoRepositoryStub, 'update')
    await sut.execute(params)
    expect(spyUpdate).toHaveBeenCalledWith(
      expect.objectContaining({
        id: params,
        active: true
      }),
      params
    )
  })
  test('Should throw if UpdateNaturezaOperacaoRepository throws', async () => {
    const { sut, updateNaturezaOperacaoRepositoryStub } = makeSut()
    jest.spyOn(updateNaturezaOperacaoRepositoryStub, 'update').mockImplementationOnce(throwError)
    const promise = sut.execute(params)
    await expect(promise).rejects.toThrow()
  })
  test('Should active a NaturezaOperacaoEntity on success', async () => {
    const { sut } = makeSut()
    const entity = await sut.execute(params)
    expect(entity.id).toBeDefined()
    expect(entity.active).toBe(true)
    expect(entity.deletedAt).toBeNull()
  })
})
