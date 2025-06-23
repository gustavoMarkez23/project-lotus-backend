import { faker } from '@faker-js/faker'
import { throwError } from '@/domain/errors/mock-shared'
import { type GetNaturezaOperacaoRepository } from '@/application/protocols/natureza-operacao/get-natureza-operacao-repository'
import { GetNaturezaOperacaoUsecase } from '@/application/usecases/module-common/natureza-operacao/get-natureza-operacao-usecase'
import { mockGetNaturezaOperacaoRepository } from '@/application/mocks'
import { NaturezaOperacaoEntity } from '@/domain/entities/module-common/natureza-operacao.entity'
import { mockNaturezaOperacaoProps } from '@/domain/mocks'

describe('GetNaturezaOperacaoUsecase', () => {
  let getNaturezaOperacaoRepositoryStub: GetNaturezaOperacaoRepository
  let sut: GetNaturezaOperacaoUsecase
  let id: number
  beforeEach(() => {
    id = faker.number.int()
    getNaturezaOperacaoRepositoryStub = mockGetNaturezaOperacaoRepository()
    sut = new GetNaturezaOperacaoUsecase(getNaturezaOperacaoRepositoryStub)
  })
  test('Should call GetNaturezaOperacaoRepository with correctly values', async () => {
    const spyGet = jest.spyOn(getNaturezaOperacaoRepositoryStub, 'findById')
    await sut.execute(id)
    expect(spyGet).toHaveBeenCalledWith(id)
  })
  test('Should throw if GetNaturezaOperacaoRepository throws', async () => {
    jest.spyOn(getNaturezaOperacaoRepositoryStub, 'findById').mockImplementationOnce(throwError)
    const promise = sut.execute(id)
    await expect(promise).rejects.toThrow()
  })
  test('Should return null if GetNaturezaOperacaoRepository returns null', async () => {
    jest.spyOn(getNaturezaOperacaoRepositoryStub, 'findById').mockResolvedValueOnce(null)
    const output = await sut.execute(id)
    expect(output).toBeNull()
  })
  test('Should return a NaturezaOperacaoEntity on success', async () => {
    const entity = new NaturezaOperacaoEntity({ ...mockNaturezaOperacaoProps({}), id })
    jest.spyOn(getNaturezaOperacaoRepositoryStub, 'findById').mockReturnValueOnce(Promise.resolve(entity))
    const output = await sut.execute(Number(entity.id))
    expect(output).toMatchObject(entity.toJSON())
  })
})
