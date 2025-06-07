import { mockCreateProdutoRepository, mockGetGrupoRepository, mockGetMarcaRepository, mockGetUnidadeMedidaRepository } from '@/application/mocks'
import { type GetGrupoRepository } from '@/application/protocols/grupo/get-grupo-repository'
import { type GetMarcaRepository } from '@/application/protocols/marca/get-marca-repository'
import { type GetUnidadeMedidaRepository } from '@/application/protocols/unidade-medida/get-unidade-medida-repository'
import { type InputCreateProdutoDto } from '@/domain/dtos/module-common/produto-dtos'
import { NotFoundError } from '@/domain/errors/not-found-error'
import { type CreateProduto } from '@/domain/protocols/module-common/produto/create-produto'
import { mockProdutoProps } from '@/domain/mocks'
import { EntityValidationError } from '@/domain/errors/validation-error'
import { type CreateProdutoRepository } from '@/application/protocols/produto/create-produto-repository'
import { throwError } from '@/domain/errors/mock-shared'
import { CreateProdutoUsecase } from '@/application/usecases/module-common/produto/create-produto-usecase'

type SutType = {
  sut: CreateProduto
  getGrupoRepositoryStub: GetGrupoRepository
  getMarcaRepositoryStub: GetMarcaRepository
  getUnidadeMedidaRepositoryStub: GetUnidadeMedidaRepository
  createProdutoRepositoryStub: CreateProdutoRepository
}
const makeSut = (): SutType => {
  const getGrupoRepositoryStub = mockGetGrupoRepository()
  const getMarcaRepositoryStub = mockGetMarcaRepository()
  const getUnidadeMedidaRepositoryStub = mockGetUnidadeMedidaRepository()
  const createProdutoRepositoryStub = mockCreateProdutoRepository()
  const sut = new CreateProdutoUsecase(getGrupoRepositoryStub, getMarcaRepositoryStub, getUnidadeMedidaRepositoryStub, createProdutoRepositoryStub)
  return { sut, getGrupoRepositoryStub, getMarcaRepositoryStub, getUnidadeMedidaRepositoryStub, createProdutoRepositoryStub }
}
describe('CreateProdutoUsecase', () => {
  let param: InputCreateProdutoDto
  beforeEach(() => {
    param = mockProdutoProps({})
  })
  test('Should call GetGrupoRepository with correct value', async () => {
    const { sut, getGrupoRepositoryStub } = makeSut()
    const spyFindById = jest.spyOn(getGrupoRepositoryStub, 'findById')
    await sut.execute(param)
    expect(spyFindById).toHaveBeenCalledWith(param.idGrupo)
  })
  test('Should throw Notfound if Grupo does not exist', async () => {
    const { sut, getGrupoRepositoryStub } = makeSut()
    jest.spyOn(getGrupoRepositoryStub, 'findById').mockResolvedValue(null)
    const promise = sut.execute(param)
    await expect(promise).rejects.toThrow(new NotFoundError(`Grupo not found using ID ${param.idGrupo}`))
  })
  test('Should call GetMarcaRepository with correct value', async () => {
    const { sut, getMarcaRepositoryStub } = makeSut()
    const spyFindById = jest.spyOn(getMarcaRepositoryStub, 'findById')
    await sut.execute(param)
    expect(spyFindById).toHaveBeenCalledWith(param.idMarca)
  })
  test('Should throw Notfound if Marca does not exist', async () => {
    const { sut, getMarcaRepositoryStub } = makeSut()
    jest.spyOn(getMarcaRepositoryStub, 'findById').mockResolvedValue(null)
    const promise = sut.execute(param)
    await expect(promise).rejects.toThrow(new NotFoundError(`Marca not found using ID ${param.idMarca}`))
  })
  test('Should call GetUnidadeMedidaRepository with correct value', async () => {
    const { sut, getUnidadeMedidaRepositoryStub } = makeSut()
    const spyFindById = jest.spyOn(getUnidadeMedidaRepositoryStub, 'findByCodigo')
    await sut.execute(param)
    expect(spyFindById).toHaveBeenCalledWith(param.idUnidadeMedida)
  })
  test('Should throw Notfound if UnidadeMedida does not exist', async () => {
    const { sut, getUnidadeMedidaRepositoryStub } = makeSut()
    jest.spyOn(getUnidadeMedidaRepositoryStub, 'findByCodigo').mockResolvedValue(null)
    const promise = sut.execute(param)
    await expect(promise).rejects.toThrow(new NotFoundError(`UnidadeMedida not found using code ${param.idUnidadeMedida}`))
  })
  test('Should throw if descricao was not provided', async () => {
    const { sut } = makeSut()
    const params = mockProdutoProps({ descricao: '' })
    const promise = sut.execute(params)
    await expect(promise).rejects.toThrow(EntityValidationError)
  })
  test('Should call CreateProdutoRepository with correct params', async () => {
    const { sut, createProdutoRepositoryStub } = makeSut()
    const createSpy = jest.spyOn(createProdutoRepositoryStub, 'create')
    await sut.execute(param)
    expect(createSpy).toHaveBeenCalledWith(expect.objectContaining({
      descricao: param.descricao,
      valorVendaVista: param.valorVendaVista,
      valorVendaPrazo: param.valorVendaPrazo,
      codigoBarra: param.codigoBarra,
      valorCusto: param.valorCusto,
      margemLucro: param.margemLucro,
      idGrupo: param.idGrupo,
      idMarca: param.idMarca,
      idUnidadeMedida: param.idUnidadeMedida
    }))
  })
  test('Should throw if CreateProdutoRepository throws', async () => {
    const { sut, createProdutoRepositoryStub } = makeSut()
    jest.spyOn(createProdutoRepositoryStub, 'create').mockImplementationOnce(throwError)
    const promise = sut.execute(param)
    await expect(promise).rejects.toThrow()
  })
  test('Should create a ProdutoEntity on success', async () => {
    const { sut } = makeSut()
    const entity = await sut.execute(param)
    expect(entity.id).toBeDefined()
    expect(entity.descricao).toEqual(param.descricao)
    expect(entity.valorVendaVista).toEqual(param.valorVendaVista)
    expect(entity.valorVendaPrazo).toEqual(param.valorVendaPrazo)
    expect(entity.codigoBarra).toEqual(param.codigoBarra)
    expect(entity.valorCusto).toEqual(param.valorCusto)
    expect(entity.margemLucro).toEqual(param.margemLucro)
    expect(entity.idGrupo).toEqual(param.idGrupo)
    expect(entity.idMarca).toEqual(param.idMarca)
    expect(entity.idUnidadeMedida).toEqual(param.idUnidadeMedida)
  })
})
