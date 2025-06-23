import { faker } from '@faker-js/faker'
import { throwError } from '@/domain/errors/mock-shared'
import { mockGetMarcaRepository } from '@/application/mocks'
import { mockMarcaProps } from '@/domain/mocks'
import { type GetMarcaRepository } from '@/application/protocols/marca/get-marca-repository'
import { GetMarcaUsecase } from '@/application/usecases/module-estoque/marca/get-marca-usecase'
import { MarcaEntity } from '@/domain/entities/module-estoque/marca.entity'

describe('GetMarcaUsecase', () => {
  let getMarcaRepositoryStub: GetMarcaRepository
  let sut: GetMarcaUsecase
  let id: number
  beforeEach(() => {
    id = faker.number.int()
    getMarcaRepositoryStub = mockGetMarcaRepository()
    sut = new GetMarcaUsecase(getMarcaRepositoryStub)
  })
  test('Should call GetMarcaRepository with correctly values', async () => {
    const spyGet = jest.spyOn(getMarcaRepositoryStub, 'findById')
    await sut.execute(id)
    expect(spyGet).toHaveBeenCalledWith(id)
  })
  test('Should throw if GetMarcaRepository throws', async () => {
    jest.spyOn(getMarcaRepositoryStub, 'findById').mockImplementationOnce(throwError)
    const promise = sut.execute(id)
    await expect(promise).rejects.toThrow()
  })
  test('Should return null if GetMarcaRepository returns null', async () => {
    jest.spyOn(getMarcaRepositoryStub, 'findById').mockResolvedValueOnce(null)
    const output = await sut.execute(id)
    expect(output).toBeNull()
  })
  test('Should return a MarcaEntity on success', async () => {
    const entity = new MarcaEntity({ ...mockMarcaProps({}), id })
    jest.spyOn(getMarcaRepositoryStub, 'findById').mockReturnValueOnce(Promise.resolve(entity))
    const output = await sut.execute(Number(entity.id))
    expect(output).toMatchObject(entity.toJSON())
  })
})
