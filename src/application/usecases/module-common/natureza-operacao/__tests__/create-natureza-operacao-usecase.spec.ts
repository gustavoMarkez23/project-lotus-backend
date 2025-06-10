import { mockCreateNaturezaOperacaoRepository } from '@/application/mocks'
import { type CreateNaturezaOperacaoRepository } from '@/application/protocols/natureza-operacao/create-natureza-operacao-repository'
import { throwError } from '@/domain/errors/mock-shared'
import { EntityValidationError } from '@/domain/errors/validation-error'
import { mockNaturezaOperacaoProps } from '@/domain/mocks'
import { type CreateNaturezaOperacao } from '@/domain/protocols/module-common/natureza-operacao/create-natureza-operacao'
import { CreateNaturezaOperacaoUsecase } from '@/application/usecases/module-common/natureza-operacao/create-natureza-operacao-usecase'

type SutType = {
  sut: CreateNaturezaOperacao
  createNaturezaOperacaoRepositoryStub: CreateNaturezaOperacaoRepository
}
const makeSut = (): SutType => {
  const createNaturezaOperacaoRepositoryStub = mockCreateNaturezaOperacaoRepository()
  const sut = new CreateNaturezaOperacaoUsecase(createNaturezaOperacaoRepositoryStub)
  return {
    sut, createNaturezaOperacaoRepositoryStub
  }
}

describe('CreateNaturezaOperacaoUsecase', () => {
  test('Should throw if descricao was not provided', async () => {
    const { sut } = makeSut()
    const params = mockNaturezaOperacaoProps({ descricao: '' })
    const promise = sut.execute(params)
    await expect(promise).rejects.toThrow(EntityValidationError)
  })
  test('Should throw if cfop was not provided', async () => {
    const { sut } = makeSut()
    const params = mockNaturezaOperacaoProps({ cfop: '' })
    const promise = sut.execute(params)
    await expect(promise).rejects.toThrow(EntityValidationError)
  })
  test('Should call CreateNaturezaOperacaoRepository with correct params', async () => {
    const { sut, createNaturezaOperacaoRepositoryStub } = makeSut()
    const mockProps = mockNaturezaOperacaoProps({ id: null })
    const createSpy = jest.spyOn(createNaturezaOperacaoRepositoryStub, 'create')
    await sut.execute({ descricao: mockProps.descricao, cfop: mockProps.cfop })
    expect(createSpy).toHaveBeenCalledWith(expect.objectContaining({
      descricao: mockProps.descricao,
      cfop: mockProps.cfop
    }))
  })
  test('Should throw if CreateNaturezaOperacaoRepository throws', async () => {
    const { sut, createNaturezaOperacaoRepositoryStub } = makeSut()
    jest.spyOn(createNaturezaOperacaoRepositoryStub, 'create').mockImplementationOnce(throwError)
    const promise = sut.execute(mockNaturezaOperacaoProps({ id: null }))
    await expect(promise).rejects.toThrow()
  })
  test('Should create a GrupoEntity on success', async () => {
    const { sut } = makeSut()
    const mockProps = mockNaturezaOperacaoProps({ id: null })
    const entity = await sut.execute(mockProps)
    expect(entity.id).toBeDefined()
    expect(entity.descricao).toEqual(mockProps.descricao)
    expect(entity.cfop).toEqual(mockProps.cfop)
  })
})
