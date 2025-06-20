import { mockCreateCompraRepository, mockGetManyProdutoRepository, mockGetNaturezaOperacaoRepository } from '@/application/mocks'
import { type CreateCompraRepository } from '@/application/protocols/compra/create-compra-repository'
import { type GetNaturezaOperacaoRepository } from '@/application/protocols/natureza-operacao/get-natureza-operacao-repository'
import { type InputCreateCompraDto } from '@/domain/dtos/module-estoque/compra-dtos'
import { throwError } from '@/domain/errors/mock-shared'
import { NotFoundError } from '@/domain/errors/not-found-error'
import { EntityValidationError } from '@/domain/errors/validation-error'
import { mockInputCreateCompraDto } from '@/domain/mocks'
import { type CreateCompra } from '@/domain/protocols/module-estoque/compra/create-compra'
import { CreateCompraUsecase } from '@/application/usecases/module-estoque/compra/create-compra-usecase'
import { type GetManyProdutoRepository } from '@/application/protocols/produto/get-many-produto-repository'

type SutType = {
  sut: CreateCompra
  getNaturezaOperacaoRepositoryStub: GetNaturezaOperacaoRepository
  getManyProdutoRepositoryStub: GetManyProdutoRepository
  createCompraRepositoryStub: CreateCompraRepository
}
const makeSut = (): SutType => {
  const getNaturezaOperacaoRepositoryStub = mockGetNaturezaOperacaoRepository()
  const getManyProdutoRepositoryStub = mockGetManyProdutoRepository()
  const createCompraRepositoryStub = mockCreateCompraRepository()
  const sut = new CreateCompraUsecase(getNaturezaOperacaoRepositoryStub, getManyProdutoRepositoryStub, createCompraRepositoryStub)
  return {
    sut, getNaturezaOperacaoRepositoryStub, createCompraRepositoryStub, getManyProdutoRepositoryStub
  }
}
describe('CreateCompraUsecase', () => {
  let params: InputCreateCompraDto
  beforeEach(() => {
    params = mockInputCreateCompraDto()
  })
  test('Should call GetNaturezaOperacaoRepository with correct value', async () => {
    const { sut, getNaturezaOperacaoRepositoryStub } = makeSut()
    const findByIdSpy = jest.spyOn(getNaturezaOperacaoRepositoryStub, 'findById')
    await sut.execute(params)
    expect(findByIdSpy).toHaveBeenCalledWith(params.idNaturezaOperacao)
  })
  test('Should throw Notfound if NaturezaOperacao does not exist', async () => {
    const { sut, getNaturezaOperacaoRepositoryStub } = makeSut()
    jest.spyOn(getNaturezaOperacaoRepositoryStub, 'findById').mockResolvedValue(null)
    const promise = sut.execute(params)
    await expect(promise).rejects.toThrow(new NotFoundError(`NaturezaOperacao not found using ID ${params.idNaturezaOperacao}`))
  })
  test('Should call GetManyProdutoRepository with correct value', async () => {
    const { sut, getManyProdutoRepositoryStub } = makeSut()
    const findManyByIdSpy = jest.spyOn(getManyProdutoRepositoryStub, 'findManyById')
    await sut.execute(params)
    expect(findManyByIdSpy).toHaveBeenCalledWith(params.itens?.map(item => item.idProduto))
  })
  test('Should throw Notfound if any Produto do not exist', async () => {
    const { sut, getManyProdutoRepositoryStub } = makeSut()
    jest.spyOn(getManyProdutoRepositoryStub, 'findManyById').mockResolvedValue([])
    const promise = sut.execute(params)
    await expect(promise).rejects.toThrow(new NotFoundError(`Produtos not found using IDs ${params.itens?.map(item => item.idProduto).join(', ')}`))
  })
  test('Should not call GetManyProdutoRepository if itens is empty', async () => {
    const { sut, getManyProdutoRepositoryStub } = makeSut()
    const findManyByIdSpy = jest.spyOn(getManyProdutoRepositoryStub, 'findManyById')

    const input = { ...params, itens: [] }

    await sut.execute(input)

    expect(findManyByIdSpy).not.toHaveBeenCalled()
  })
  test('Should not call GetManyProdutoRepository if itens is undefined', async () => {
    const { sut, getManyProdutoRepositoryStub } = makeSut()
    const findManyByIdSpy = jest.spyOn(getManyProdutoRepositoryStub, 'findManyById')

    const input = { ...params, itens: undefined }

    await sut.execute(input)

    expect(findManyByIdSpy).not.toHaveBeenCalled()
  })
  test('Should throw if parameter is not valid', async () => {
    const { sut } = makeSut()
    const promise = sut.execute({ ...params, dataCompra: null as any })
    await expect(promise).rejects.toThrow(EntityValidationError)
  })
  test('Should call CreateCompraRepository with correct params', async () => {
    const { sut, createCompraRepositoryStub } = makeSut()
    const createSpy = jest.spyOn(createCompraRepositoryStub, 'create')
    await sut.execute(params)
    expect(createSpy).toHaveBeenCalledWith(expect.objectContaining({
      idNaturezaOperacao: params.idNaturezaOperacao,
      dataCompra: params.dataCompra,
      metodoPagamento: params.metodoPagamento,
      valorDesconto: params.valorDesconto,
      valorFrete: params.valorFrete,
      valorOutrasDespesas: params.valorOutrasDespesas,
      itens: expect.arrayContaining(
        (params.itens ?? []).map(item => expect.objectContaining({
          idProduto: item.idProduto,
          quantidade: item.quantidade,
          valorUnitario: item.valorUnitario
        }))
      )
    }))
  })
  test('Should throw if CreateCompraRepository throws', async () => {
    const { sut, createCompraRepositoryStub } = makeSut()
    jest.spyOn(createCompraRepositoryStub, 'create').mockImplementationOnce(throwError)
    const promise = sut.execute(params)
    await expect(promise).rejects.toThrow()
  })
  test('Should create a CompraEntity on success', async () => {
    const { sut } = makeSut()
    const entity = await sut.execute(params)
    expect(entity.id).toBeDefined()
    expect(entity.idNaturezaOperacao).toEqual(params.idNaturezaOperacao)
    expect(entity.dataCompra).toEqual(params.dataCompra)
    expect(entity.metodoPagamento).toEqual(params.metodoPagamento)
    expect(entity.valorDesconto).toEqual(params.valorDesconto)
    expect(entity.valorFrete).toEqual(params.valorFrete)
    expect(entity.valorOutrasDespesas).toEqual(params.valorOutrasDespesas)
  })
})
