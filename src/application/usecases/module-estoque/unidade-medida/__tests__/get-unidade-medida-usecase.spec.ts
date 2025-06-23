import { faker } from '@faker-js/faker'
import { throwError } from '@/domain/errors/mock-shared'
import { type GetUnidadeMedidaRepository } from '@/application/protocols/unidade-medida/get-unidade-medida-repository'
import { GetUnidadeMedidaUsecase } from '../get-unidade-medida-usecase'
import { mockGetUnidadeMedidaRepository } from '@/application/mocks'
import { UnidadeMedidaEntity } from '@/domain/entities/module-estoque/unidade-medida.entity'
import { mockUnidadeMedidaProps } from '@/domain/mocks'

describe('GetUnidadeMedidaUsecase', () => {
  let getUnidadeMedidaRepositoryStub: GetUnidadeMedidaRepository
  let sut: GetUnidadeMedidaUsecase
  let codigo: string
  beforeEach(() => {
    codigo = faker.string.alpha({ length: { min: 2, max: 2 } })
    getUnidadeMedidaRepositoryStub = mockGetUnidadeMedidaRepository()
    sut = new GetUnidadeMedidaUsecase(getUnidadeMedidaRepositoryStub)
  })
  test('Should call GetUnidadeMedidaRepository with correctly values', async () => {
    const spyGet = jest.spyOn(getUnidadeMedidaRepositoryStub, 'findByCodigo')
    await sut.execute(codigo)
    expect(spyGet).toHaveBeenCalledWith(codigo)
  })
  test('Should throw if GetUnidadeMedidaRepository throws', async () => {
    jest.spyOn(getUnidadeMedidaRepositoryStub, 'findByCodigo').mockImplementationOnce(throwError)
    const promise = sut.execute(codigo)
    await expect(promise).rejects.toThrow()
  })
  test('Should return null if GetUnidadeMedidaRepository returns null', async () => {
    jest.spyOn(getUnidadeMedidaRepositoryStub, 'findByCodigo').mockResolvedValueOnce(null)
    const output = await sut.execute(codigo)
    expect(output).toBeNull()
  })
  test('Should return a UnidadeMedidaEntity on success', async () => {
    const entity = new UnidadeMedidaEntity({ ...mockUnidadeMedidaProps({}), codigo })
    jest.spyOn(getUnidadeMedidaRepositoryStub, 'findByCodigo').mockReturnValueOnce(Promise.resolve(entity))
    const output = await sut.execute(entity.codigo)
    expect(output).toMatchObject(entity.toJSON())
  })
})
