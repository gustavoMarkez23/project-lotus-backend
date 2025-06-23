import { faker } from '@faker-js/faker'
import { throwError } from '@/domain/errors/mock-shared'
import { type GetLocalEstoqueRepository } from '@/application/protocols/local-estoque/get-local-estoque-repository'
import { GetLocalEstoqueUsecase } from '../get-local-estoque-usecase'
import { LocalEstoqueEntity } from '@/domain/entities/module-estoque/local-estoque.entity'
import { mockLocalEstoqueProps } from '@/domain/mocks'
import { mockGetLocalEstoqueRepository } from '@/application/mocks'

describe('GetLocalEstoqueUsecase', () => {
  let getLocalEstoqueRepositoryStub: GetLocalEstoqueRepository
  let sut: GetLocalEstoqueUsecase
  let id: number
  beforeEach(() => {
    id = faker.number.int()
    getLocalEstoqueRepositoryStub = mockGetLocalEstoqueRepository()
    sut = new GetLocalEstoqueUsecase(getLocalEstoqueRepositoryStub)
  })
  test('Should call GetLocalEstoqueRepository with correctly values', async () => {
    const spyGet = jest.spyOn(getLocalEstoqueRepositoryStub, 'findById')
    await sut.execute(id)
    expect(spyGet).toHaveBeenCalledWith(id)
  })
  test('Should throw if GetLocalEstoqueRepository throws', async () => {
    jest.spyOn(getLocalEstoqueRepositoryStub, 'findById').mockImplementationOnce(throwError)
    const promise = sut.execute(id)
    await expect(promise).rejects.toThrow()
  })
  test('Should return null if GetLocalEstoqueRepository returns null', async () => {
    jest.spyOn(getLocalEstoqueRepositoryStub, 'findById').mockResolvedValueOnce(null)
    const output = await sut.execute(id)
    expect(output).toBeNull()
  })
  test('Should return a LocalEstoqueEntity on success', async () => {
    const entity = new LocalEstoqueEntity({ ...mockLocalEstoqueProps({}), id })
    jest.spyOn(getLocalEstoqueRepositoryStub, 'findById').mockReturnValueOnce(Promise.resolve(entity))
    const output = await sut.execute(Number(entity.id))
    expect(output).toMatchObject(entity.toJSON())
  })
})
