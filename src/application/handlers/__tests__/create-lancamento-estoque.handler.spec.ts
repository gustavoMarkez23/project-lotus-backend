import { mockCreateLancamentoEstoqueRepository } from '@/application/mocks'
import { type CreateLancamentoEstoqueRepository } from '@/application/protocols/lancamento-estoque/create-lancamento-estoque-repository'
import { type CreateLancamentoEstoqueEvent } from '@/domain/protocols/module-estoque/lancamento-estoque/create-lancamento-estoque.event'
import { CreateLancamentoEstoqueHandler } from '@/application/handlers/create-lancamento-estoque.handler'
import { mockEntradaEstoqueDomainEvent } from '@/domain/mocks'
import { throwError } from '@/domain/errors/mock-shared'

type SutType = {
  sut: CreateLancamentoEstoqueEvent
  createLancamentoEstoqueRepositoryStub: CreateLancamentoEstoqueRepository
}
const makeSut = (): SutType => {
  const createLancamentoEstoqueRepositoryStub = mockCreateLancamentoEstoqueRepository()
  const sut = new CreateLancamentoEstoqueHandler(createLancamentoEstoqueRepositoryStub)
  return {
    sut, createLancamentoEstoqueRepositoryStub
  }
}
describe('CreateLancamentoEstoqueHandler', () => {
  test('Should call CreateLancamentoEstoqueRepository with correct LancamentoEstoqueEntity', async () => {
    const { sut, createLancamentoEstoqueRepositoryStub } = makeSut()
    const event = mockEntradaEstoqueDomainEvent({})
    const createSpy = jest.spyOn(createLancamentoEstoqueRepositoryStub, 'create')

    await sut.handle(event)
    expect(createSpy).toHaveBeenCalled()
    const entity = createSpy.mock.calls[0][0]
    expect(entity.idProduto).toBe(event.idProduto)
    expect(entity.idLocalEstoque).toBe(event.idLocalEstoque)
    expect(entity.quantidade).toBe(event.quantidade)
    expect(entity.tipo).toBe(event.tipo)
    expect(entity.origem).toBe(event.origem)
    expect(entity.idReferencia).toBe(event.idReferencia ?? null)
    expect(entity.observacao).toBe(event.observacao ?? '')
  })
  test('Should throw if CreateLancamentoEstoqueRepository throws', async () => {
    const { sut, createLancamentoEstoqueRepositoryStub } = makeSut()
    jest.spyOn(createLancamentoEstoqueRepositoryStub, 'create').mockImplementationOnce(throwError)
    const event = mockEntradaEstoqueDomainEvent({})

    const promise = sut.handle(event)

    await expect(promise).rejects.toThrow()
  })

  test('Should execute without errors', async () => {
    const { sut } = makeSut()
    const event = mockEntradaEstoqueDomainEvent({})
    await expect(sut.handle(event)).resolves.not.toThrow()
  })
})
