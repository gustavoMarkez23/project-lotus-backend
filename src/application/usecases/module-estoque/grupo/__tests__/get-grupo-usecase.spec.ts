import { type GetGrupoRepository } from '@/application/protocols/grupo/get-grupo-repository'
import { faker } from '@faker-js/faker'
import { GetGrupoUsecase } from '@/application/usecases/module-estoque/grupo/get-grupo-usecase'
import { throwError } from '@/domain/errors/mock-shared'
import { mockGetGrupoRepository } from '@/application/mocks'
import { mockGrupoProps } from '@/domain/mocks'
import { GrupoEntity } from '@/domain/entities/module-estoque/grupo.entity'

describe('GetGrupoUsecase', () => {
  let getGrupoRepositoryStub: GetGrupoRepository
  let sut: GetGrupoUsecase
  let id: number
  beforeEach(() => {
    id = faker.number.int()
    getGrupoRepositoryStub = mockGetGrupoRepository()
    sut = new GetGrupoUsecase(getGrupoRepositoryStub)
  })
  test('Should call GetGrupoRepository with correctly values', async () => {
    const spyGet = jest.spyOn(getGrupoRepositoryStub, 'findById')
    await sut.execute(id)
    expect(spyGet).toHaveBeenCalledWith(id)
  })
  test('Should throw if GetGrupoRepository throws', async () => {
    jest.spyOn(getGrupoRepositoryStub, 'findById').mockImplementationOnce(throwError)
    const promise = sut.execute(id)
    await expect(promise).rejects.toThrow()
  })
  test('Should return null if GetGrupoRepository returns null', async () => {
    jest.spyOn(getGrupoRepositoryStub, 'findById').mockResolvedValueOnce(null)
    const output = await sut.execute(id)
    expect(output).toBeNull()
  })
  test('Should return a GrupoEntity on success', async () => {
    const entity = new GrupoEntity({ ...mockGrupoProps({}), id })
    jest.spyOn(getGrupoRepositoryStub, 'findById').mockReturnValueOnce(Promise.resolve(entity))
    const output = await sut.execute(Number(entity.id))
    expect(output).toMatchObject(entity.toJSON())
  })
})
