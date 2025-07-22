import { CompraOutputMapper, type OutputCompra } from '@/domain/dtos/module-estoque/compra-dtos'
import { mockCompraProps } from '@/domain/mocks'
import { type GetCompra } from '@/domain/protocols/module-estoque/compra'
import { BaseCompraUsecase } from '@/application/usecases/module-estoque/compra/base-compra-usecase'
import { type GetCompraRepository } from '@/application/protocols/compra/get-compra-repository'
import { mockGetCompraRespository } from '@/application/mocks'
import { faker } from '@faker-js/faker'
import { NotFoundError } from '@/domain/errors/not-found-error'
import { throwError } from '@/domain/errors/mock-shared'
import { CompraEntity } from '@/domain/entities/module-estoque/compra.entity'

export class GetCompraUsecase extends BaseCompraUsecase implements GetCompra {
  async execute (input: number): Promise<OutputCompra> {
    const compraEntity = await this.getEntity(input)
    return CompraOutputMapper(compraEntity)
  }
}

type SutType = {
  sut: GetCompra
  getCompraRepositoryStub: GetCompraRepository
}
const makeSut = (): SutType => {
  const getCompraRepositoryStub = mockGetCompraRespository()
  const sut = new GetCompraUsecase(getCompraRepositoryStub)
  return {
    sut, getCompraRepositoryStub
  }
}
describe('GetCompraUsecase', () => {
  let param: number
  beforeEach(() => {
    param = faker.number.int()
  })
  test('Should call GetCompraRepository with correct params', async () => {
    const { sut, getCompraRepositoryStub } = makeSut()
    const findByIdSpy = jest.spyOn(getCompraRepositoryStub, 'findById')
    await sut.execute(param)
    expect(findByIdSpy).toHaveBeenCalledWith(param)
  })
  test('Should throw if GetCompraRepository throws', async () => {
    const { sut, getCompraRepositoryStub } = makeSut()
    jest.spyOn(getCompraRepositoryStub, 'findById').mockImplementationOnce(throwError)
    const promise = sut.execute(param)
    await expect(promise).rejects.toThrow()
  })
  test('Should throw Notfound if Compra does not exist', async () => {
    const { sut, getCompraRepositoryStub } = makeSut()
    jest.spyOn(getCompraRepositoryStub, 'findById').mockResolvedValue(null)
    const promise = sut.execute(param)
    await expect(promise).rejects.toThrow(new NotFoundError(`Compra not found using ID ${param}`))
  })
  test('Should return a CompraEntity on success', async () => {
    const { sut, getCompraRepositoryStub } = makeSut()
    const entity = new CompraEntity(mockCompraProps({ id: param }))
    jest.spyOn(getCompraRepositoryStub, 'findById').mockReturnValueOnce(Promise.resolve(entity))
    const output = await sut.execute(Number(entity.id))
    expect(output.id).toBe(entity.id)
    expect(output.idNaturezaOperacao).toBe(entity.idNaturezaOperacao)
    expect(output.dataCompra).toBe(entity.dataCompra)
    expect(output.metodoPagamento).toBe(entity.metodoPagamento)
    expect(output.situacao).toBe(entity.situacao)
    expect(output.valorDesconto).toBe(entity.valorDesconto)
    expect(output.valorFrete).toBe(entity.valorFrete)
    expect(output.valorOutrasDespesas).toBe(entity.valorOutrasDespesas)
    expect(output.valorProdutos).toBe(entity.valorProdutos)
    expect(output.valorTotal).toBe(entity.valorTotal)
    expect(output.itens.length).toBe(entity.itens.length)
  })
})
