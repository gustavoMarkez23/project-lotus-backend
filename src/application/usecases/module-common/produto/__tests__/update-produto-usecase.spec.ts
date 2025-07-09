import { faker } from '@faker-js/faker'
import { mockGetGrupoRepository, mockGetMarcaRepository, mockGetProdutoRepository, mockGetUnidadeMedidaRepository, mockUpdateProdutoRepository } from '@/application/mocks'
import { type UpdateProdutoRepository, type GetProdutoRepository } from '@/application/protocols/produto'
import { type InputUpdateProdutoDto } from '@/domain/dtos/module-common/produto-dtos'
import { mockProdutoProps } from '@/domain/mocks'
import { type UpdateProduto } from '@/domain/protocols/module-common/produto/update-produto'
import { throwError } from '@/domain/errors/mock-shared'
import { NotFoundError } from '@/domain/errors/not-found-error'
import { EntityValidationError } from '@/domain/errors/validation-error'
import { type GetGrupoRepository } from '@/application/protocols/grupo'
import { type GetMarcaRepository } from '@/application/protocols/marca'
import { type GetUnidadeMedidaRepository } from '@/application/protocols/unidade-medida'
import { ProdutoEntity } from '@/domain/entities/module-common/produto.entity'
import { UpdateProdutoUsecase } from '@/application/usecases/module-common/produto/update-produto-usecase'

type SutType = {
  sut: UpdateProduto
  getGrupoRepositoryStub: GetGrupoRepository
  getMarcaRepositoryStub: GetMarcaRepository
  getUnidadeMedidaRepositoryStub: GetUnidadeMedidaRepository
  getProdutoRepositoryStub: GetProdutoRepository
  updateProdutoRepositoryStub: UpdateProdutoRepository
}
const makeSut = (): SutType => {
  const getGrupoRepositoryStub = mockGetGrupoRepository()
  const getMarcaRepositoryStub = mockGetMarcaRepository()
  const getUnidadeMedidaRepositoryStub = mockGetUnidadeMedidaRepository()
  const getProdutoRepositoryStub = mockGetProdutoRepository()
  const updateProdutoRepositoryStub = mockUpdateProdutoRepository()
  const sut = new UpdateProdutoUsecase(
    getGrupoRepositoryStub,
    getMarcaRepositoryStub,
    getUnidadeMedidaRepositoryStub,
    getProdutoRepositoryStub,
    updateProdutoRepositoryStub
  )
  return {
    sut, getProdutoRepositoryStub, getGrupoRepositoryStub, getMarcaRepositoryStub, getUnidadeMedidaRepositoryStub, updateProdutoRepositoryStub
  }
}
describe('UpdateProdutoUsecase', () => {
  let dtoMock: InputUpdateProdutoDto
  let mockId: number
  beforeEach(() => {
    mockId = faker.number.int()
    dtoMock = { ...mockProdutoProps({}), id: mockId }
  })
  test('Should call GetProdutoRepository with correctly values', async () => {
    const { sut, getProdutoRepositoryStub } = makeSut()
    const spyGet = jest.spyOn(getProdutoRepositoryStub, 'findById')
    await sut.execute(dtoMock)
    expect(spyGet).toHaveBeenCalledWith(dtoMock.id)
  })
  test('Should throw NotFound error if GetProdutoRepository returns null', async () => {
    const { sut, getProdutoRepositoryStub } = makeSut()
    jest.spyOn(getProdutoRepositoryStub, 'findById').mockResolvedValueOnce(null)
    const response = sut.execute(dtoMock)
    await expect(response).rejects.toThrow(NotFoundError)
    await expect(response).rejects.toThrow(`Produto not found using ID ${dtoMock.id}`)
  })
  test('Should throw if GetProdutoRepository throws', async () => {
    const { sut, getProdutoRepositoryStub } = makeSut()

    jest.spyOn(getProdutoRepositoryStub, 'findById').mockImplementationOnce(throwError)
    const promise = sut.execute(dtoMock)
    await expect(promise).rejects.toThrow()
  })
  test('Should throw if invalid data was provided', async () => {
    const { sut } = makeSut()
    const promise = sut.execute({ ...dtoMock, descricao: '' })
    await expect(promise).rejects.toThrow(EntityValidationError)
  })
  test('Should call GetGrupoRepository with correct value', async () => {
    const { sut, getGrupoRepositoryStub } = makeSut()
    const spyFindById = jest.spyOn(getGrupoRepositoryStub, 'findById')
    await sut.execute(dtoMock)
    expect(spyFindById).toHaveBeenCalledWith(dtoMock.idGrupo)
  })
  test('Should throw Notfound if Grupo does not exist', async () => {
    const { sut, getGrupoRepositoryStub } = makeSut()
    jest.spyOn(getGrupoRepositoryStub, 'findById').mockResolvedValue(null)
    const promise = sut.execute(dtoMock)
    await expect(promise).rejects.toThrow(new NotFoundError(`Grupo not found using ID ${dtoMock.idGrupo}`))
  })
  test('Should call GetMarcaRepository with correct value', async () => {
    const { sut, getMarcaRepositoryStub } = makeSut()
    const spyFindById = jest.spyOn(getMarcaRepositoryStub, 'findById')
    await sut.execute(dtoMock)
    expect(spyFindById).toHaveBeenCalledWith(dtoMock.idMarca)
  })
  test('Should throw Notfound if Marca does not exist', async () => {
    const { sut, getMarcaRepositoryStub } = makeSut()
    jest.spyOn(getMarcaRepositoryStub, 'findById').mockResolvedValue(null)
    const promise = sut.execute(dtoMock)
    await expect(promise).rejects.toThrow(new NotFoundError(`Marca not found using ID ${dtoMock.idMarca}`))
  })
  test('Should call GetUnidadeMedidaRepository with correct value', async () => {
    const { sut, getUnidadeMedidaRepositoryStub } = makeSut()
    const spyFindById = jest.spyOn(getUnidadeMedidaRepositoryStub, 'findByCodigo')
    await sut.execute(dtoMock)
    expect(spyFindById).toHaveBeenCalledWith(dtoMock.idUnidadeMedida)
  })
  test('Should throw Notfound if UnidadeMedida does not exist', async () => {
    const { sut, getUnidadeMedidaRepositoryStub } = makeSut()
    jest.spyOn(getUnidadeMedidaRepositoryStub, 'findByCodigo').mockResolvedValue(null)
    const promise = sut.execute(dtoMock)
    await expect(promise).rejects.toThrow(new NotFoundError(`UnidadeMedida not found using code ${dtoMock.idUnidadeMedida}`))
  })
  test('Should call UpdateProdutoRepository with correct values', async () => {
    const { sut, getProdutoRepositoryStub, updateProdutoRepositoryStub } = makeSut()
    const mockProdutoEntity = new ProdutoEntity(mockProdutoProps({ id: dtoMock.id }))
    jest.spyOn(getProdutoRepositoryStub, 'findById').mockReturnValueOnce(Promise.resolve(mockProdutoEntity))
    const spyUpdate = jest.spyOn(updateProdutoRepositoryStub, 'update')
    await sut.execute(dtoMock)

    expect(spyUpdate).toHaveBeenCalledWith(
      expect.objectContaining({
        id: dtoMock.id,
        codigoBarra: dtoMock.codigoBarra,
        idGrupo: dtoMock.idGrupo,
        idMarca: dtoMock.idMarca,
        idUnidadeMedida: dtoMock.idUnidadeMedida,
        margemLucro: dtoMock.margemLucro,
        valorCusto: dtoMock.valorCusto,
        valorVendaPrazo: dtoMock.valorVendaPrazo,
        valorVendaVista: dtoMock.valorVendaVista,
        descricao: dtoMock.descricao
      }),
      dtoMock.id
    )
  })
  test('Should throw if UpdateProdutoRepository throws', async () => {
    const { sut, updateProdutoRepositoryStub } = makeSut()
    jest.spyOn(updateProdutoRepositoryStub, 'update').mockImplementationOnce(throwError)
    const promise = sut.execute(dtoMock)
    await expect(promise).rejects.toThrow()
  })
  test('Should update a ProdutoEntity on success', async () => {
    const { sut, getProdutoRepositoryStub } = makeSut()
    const mockEntity = new ProdutoEntity(mockProdutoProps({ id: dtoMock.id }))
    mockEntity.update(dtoMock)
    jest.spyOn(getProdutoRepositoryStub, 'findById').mockReturnValueOnce(Promise.resolve(mockEntity))

    const entity = await sut.execute(dtoMock)
    expect(entity.id).toBeDefined()
    expect(entity.descricao).toEqual(dtoMock.descricao)
    expect(entity.codigoBarra).toEqual(dtoMock.codigoBarra)
    expect(entity.idGrupo).toEqual(dtoMock.idGrupo)
    expect(entity.idMarca).toEqual(dtoMock.idMarca)
    expect(entity.idUnidadeMedida).toEqual(dtoMock.idUnidadeMedida)
    expect(entity.margemLucro).toEqual(dtoMock.margemLucro)
    expect(entity.valorCusto).toEqual(dtoMock.valorCusto)
    expect(entity.valorVendaPrazo).toEqual(dtoMock.valorVendaPrazo)
    expect(entity.valorVendaVista).toEqual(dtoMock.valorVendaVista)
  })
})
