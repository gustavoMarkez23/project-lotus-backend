import { mockSaveEstoqueRepository, mockGetByProdutoAndLocalEstoqueRepository, mockGetCompraRespository } from '@/application/mocks'
import { type GetCompraRepository } from '@/application/protocols/compra/get-compra-repository'
import { type SaveEstoqueRepository } from '@/application/protocols/estoque/save-estoque-repository'
import { type GetByProdutoAndLocalEstoqueRepository } from '@/application/protocols/estoque/get-by-produto-and-localestoque-repository'
import { type InputFinishCompraDto, type OutputCompra } from '@/domain/dtos/module-estoque/compra-dtos'
import { CompraItemEntity } from '@/domain/entities/module-estoque/compra-item.entity'
import { CompraEntity } from '@/domain/entities/module-estoque/compra.entity'
import { NotFoundError } from '@/domain/errors/not-found-error'
import { mockCompraEntity, mockCompraItemProps, mockCompraProps } from '@/domain/mocks'
import { type FinishCompra } from '@/domain/protocols/module-estoque/compra'
import { faker } from '@faker-js/faker'
import { EstoqueEntity } from '@/domain/entities/module-estoque/estoque.entity'

export class FinishCompraUsecase implements FinishCompra {
  constructor (
    private readonly getCompraRepository: GetCompraRepository,
    private readonly getByProdutoAndLocalEstoqueRepository: GetByProdutoAndLocalEstoqueRepository,
    private readonly saveEstoqueRepositoryStub: SaveEstoqueRepository
  ) {}

  async execute (input: InputFinishCompraDto): Promise<OutputCompra> {
    const compra = await this.getCompraRepository.findById(input.idCompra)
    if (!compra) throw new NotFoundError(`Compra not found using ID ${input.idCompra}`)

    compra.finalizar()

    for (const item of compra.itens) {
      let estoque = await this.getByProdutoAndLocalEstoqueRepository.findByProdutoAndLocal(item.idProduto, input.idLocalEstoque)
      if (!estoque) {
        estoque = new EstoqueEntity({
          idProduto: item.idProduto,
          idLocalEstoque: input.idLocalEstoque,
          quantidade: 0
        })
      }
      estoque.entrada(item.quantidade)
      await this.saveEstoqueRepositoryStub.save(estoque)
    }

    return await Promise.resolve(mockCompraEntity())
  }
}

type SutType = {
  sut: FinishCompra
  getCompraRepositoryStub: GetCompraRepository
  getByProdutoAndLocalEstoqueRepositoryStub: GetByProdutoAndLocalEstoqueRepository
  saveEstoqueRepositoryStub: SaveEstoqueRepository
}
const makeSut = (): SutType => {
  const getCompraRepositoryStub = mockGetCompraRespository()
  const getByProdutoAndLocalEstoqueRepositoryStub = mockGetByProdutoAndLocalEstoqueRepository()
  const saveEstoqueRepositoryStub = mockSaveEstoqueRepository()
  const sut = new FinishCompraUsecase(getCompraRepositoryStub, getByProdutoAndLocalEstoqueRepositoryStub, saveEstoqueRepositoryStub)
  return {
    sut, getCompraRepositoryStub, getByProdutoAndLocalEstoqueRepositoryStub, saveEstoqueRepositoryStub
  }
}

describe('CreateCompraUsecase', () => {
  let params: InputFinishCompraDto
  beforeEach(() => {
    params = {
      idCompra: faker.number.int(),
      idLocalEstoque: faker.number.int()
    }
  })
  test('Should call GetCompraRepository with correct value', async () => {
    const { sut, getCompraRepositoryStub } = makeSut()
    const findByIdSpy = jest.spyOn(getCompraRepositoryStub, 'findById')
    await sut.execute(params)
    expect(findByIdSpy).toHaveBeenCalledWith(params.idCompra)
  })
  test('Should throw Notfound if Compra does not exist', async () => {
    const { sut, getCompraRepositoryStub } = makeSut()
    jest.spyOn(getCompraRepositoryStub, 'findById').mockResolvedValue(null)
    const promise = sut.execute(params)
    await expect(promise).rejects.toThrow(new NotFoundError(`Compra not found using ID ${params.idCompra}`))
  })
  test('Should call finalizar on CompraEntity', async () => {
    const { sut, getCompraRepositoryStub } = makeSut()
    const compraMock = mockCompraEntity()
    const finalizarSpy = jest.spyOn(compraMock, 'finalizar')
    jest.spyOn(getCompraRepositoryStub, 'findById').mockResolvedValue(compraMock)
    await sut.execute(params)

    expect(finalizarSpy).toHaveBeenCalled()
  })
  test('Should call GetByProdutoAndLocalEstoqueRepository for each item', async () => {
    const { sut, getCompraRepositoryStub, getByProdutoAndLocalEstoqueRepositoryStub } = makeSut()
    const findByProdutoAndLocalSpy = jest.spyOn(getByProdutoAndLocalEstoqueRepositoryStub, 'findByProdutoAndLocal')
    const compraMock = new CompraEntity(mockCompraProps({
      id: params.idCompra,
      itens: [
        new CompraItemEntity(mockCompraItemProps({})),
        new CompraItemEntity(mockCompraItemProps({}))
      ]
    }))
    jest.spyOn(getCompraRepositoryStub, 'findById').mockResolvedValue(compraMock)
    await sut.execute(params)
    expect(findByProdutoAndLocalSpy).toHaveBeenCalledTimes(2)
  })
  test('Should create new EstoqueEntity if not found', async () => {
    const { sut, getCompraRepositoryStub, getByProdutoAndLocalEstoqueRepositoryStub, saveEstoqueRepositoryStub } = makeSut()
    jest.spyOn(getByProdutoAndLocalEstoqueRepositoryStub, 'findByProdutoAndLocal').mockResolvedValue(null)
    const saveEstoqueSpy = jest.spyOn(saveEstoqueRepositoryStub, 'save')
    const compraMock = mockCompraEntity()
    jest.spyOn(getCompraRepositoryStub, 'findById').mockResolvedValue(compraMock)
    await sut.execute(params)
    expect(saveEstoqueSpy).toHaveBeenCalled()
  })
  // test('Should call entrada on existing EstoqueEntity', async () => {
  //   const { sut, getCompraRepositoryStub, getByProdutoAndLocalEstoqueRepositoryStub } = makeSut()
  //   const estoqueMock = mockEstoqueEntity()
  //   const entradaSpy = jest.spyOn(estoqueMock, 'entrada')
  //   jest.spyOn(getByProdutoAndLocalEstoqueRepositoryStub, 'findByProdutoAndLocal').mockResolvedValue(estoqueMock)
  //   const compraMock = new CompraEntity(mockCompraProps({
  //     id: params.idCompra,
  //     itens: [ new CompraItemEntity(mockCompraItemProps({})) ]
  //   }))
  //   jest.spyOn(getCompraRepositoryStub, 'findById').mockResolvedValue(compraMock)
  //   await sut.execute(params)
  //   expect(entradaSpy).toHaveBeenCalledWith(compraMock.itens[0].quantidade)
  // })

  // test('Should save updated EstoqueEntity', async () => {
  //   const { sut, getCompraRepositoryStub, getByProdutoAndLocalEstoqueRepositoryStub } = makeSut()
  //   const estoqueMock = mockEstoqueEntity()
  //   jest.spyOn(getByProdutoAndLocalEstoqueRepositoryStub, 'findByProdutoAndLocal').mockResolvedValue(estoqueMock)
  //   const saveSpy = jest.spyOn(getByProdutoAndLocalEstoqueRepositoryStub, 'save')
  //   const compraMock = new CompraEntity(mockCompraProps({
  //     id: params.idCompra,
  //     itens: [ new CompraItemEntity(mockCompraItemProps({})) ]
  //   }))
  //   jest.spyOn(getCompraRepositoryStub, 'findById').mockResolvedValue(compraMock)
  //   await sut.execute(params)
  //   expect(saveSpy).toHaveBeenCalledWith(expect.any(EstoqueEntity))
  // })

  // test('Should save CompraEntity after finalizing', async () => {
  //   const { sut, getCompraRepositoryStub } = makeSut()
  //   const saveSpy = jest.spyOn(getCompraRepositoryStub, 'save')
  //   const compraMock = new CompraEntity(mockCompraProps({
  //     id: params.idCompra,
  //     itens: [ new CompraItemEntity(mockCompraItemProps({})) ]
  //   }))
  //   jest.spyOn(getCompraRepositoryStub, 'findById').mockResolvedValue(compraMock)
  //   await sut.execute(params)
  //   expect(saveSpy).toHaveBeenCalledWith(compraMock)
  // })

  // test('Should throw if execute fails internally', async () => {
  //   const { sut, getCompraRepositoryStub } = makeSut()
  //   const compraMock = new CompraEntity(mockCompraProps({
  //     id: params.idCompra,
  //     itens: [ new CompraItemEntity(mockCompraItemProps({})) ]
  //   }))
  //   jest.spyOn(compraMock, 'finalizar').mockImplementation(() => { throw new Error('any error') })
  //   jest.spyOn(getCompraRepositoryStub, 'findById').mockResolvedValue(compraMock)
  //   const promise = sut.execute(params)
  //   await expect(promise).rejects.toThrow('any error')
  // })
})
