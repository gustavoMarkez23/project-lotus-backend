import { type CreateMarcaRepositoryDto, type InputCreateMarcaDto, type OutputMarca } from '@/domain/dtos/module-estoque/marca-dtos'
import { type CreateMarca } from '@/domain/protocols/module-estoque/marca/create-marca'
import { EntityValidationError } from '@/domain/errors/validation-error'
import { MarcaEntity } from '@/domain/entities/module-estoque/marca.entity'
import { type CreateMarcaRepository } from '@/application/protocols/marca/create-marca-repository'
import { mockMarcaEntity, mockMarcaProps } from '@/domain/mocks'
import { throwError } from '@/domain/errors/mock-shared'

class CreateMarcaUsecase implements CreateMarca {
  constructor (private readonly createEntityRepository: CreateMarcaRepository) {}
  async execute (input: InputCreateMarcaDto): Promise<OutputMarca> {
    const entity = new MarcaEntity(input)
    await this.createEntityRepository.create(entity.toJSON())
    return await Promise.resolve(entity)
  }
}
class CreateMarcaRepositoryStub implements CreateMarcaRepository {
  async create (data: CreateMarcaRepositoryDto): Promise<MarcaEntity> {
    return await Promise.resolve(mockMarcaEntity())
  }
}
type SutType = {
  sut: CreateMarca
  createMarcaRepositoryStub: CreateMarcaRepository
}
const makeSut = (): SutType => {
  const createMarcaRepositoryStub = new CreateMarcaRepositoryStub()
  const sut = new CreateMarcaUsecase(createMarcaRepositoryStub)
  return { sut, createMarcaRepositoryStub }
}
describe('CreateMarcaUsecase', () => {
  test('Should throw if description was not provided', async () => {
    const { sut } = makeSut()
    const promise = sut.execute({ description: '' })
    await expect(promise).rejects.toThrow(EntityValidationError)
  })
  test('Should call CreateMarcaRepository with correct params', async () => {
    const { sut, createMarcaRepositoryStub } = makeSut()
    const mockProps = mockMarcaProps({ id: null })
    const createSpy = jest.spyOn(createMarcaRepositoryStub, 'create')
    await sut.execute({ description: mockProps.description })
    expect(createSpy).toHaveBeenCalledWith(expect.objectContaining({
      description: mockProps.description
    }))
  })
  test('Should throw if CreateMarcaRepository throws', async () => {
    const { sut, createMarcaRepositoryStub } = makeSut()
    jest.spyOn(createMarcaRepositoryStub, 'create').mockImplementationOnce(throwError)
    const promise = sut.execute(mockMarcaProps({ id: null }))
    await expect(promise).rejects.toThrow()
  })
  test('Should create a MarcaEntity on success', async () => {
    const { sut } = makeSut()
    const mockProps = mockMarcaProps({ id: null })
    const marcaEntity = await sut.execute(mockProps)
    expect(marcaEntity.id).toBeDefined()
    expect(marcaEntity.description).toEqual(mockProps.description)
  })
})
