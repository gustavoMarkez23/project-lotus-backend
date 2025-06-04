import { type InputCreateMarcaDto, type OutputMarca } from '@/domain/dtos/module-estoque/marca-dtos'
import { type CreateMarca } from '@/domain/protocols/module-estoque/marca/create-marca'
import { EntityValidationError } from '@/domain/errors/validation-error'
import { MarcaEntity } from '@/domain/entities/module-estoque/marca.entity'

class CreateMarcaUsecase implements CreateMarca {
  async execute (input: InputCreateMarcaDto): Promise<OutputMarca> {
    const entity = new MarcaEntity(input)
    return await Promise.resolve(entity)
  }
}
type SutType = {
  sut: CreateMarca
}
const makeSut = (): SutType => {
  const sut = new CreateMarcaUsecase()
  return { sut }
}
describe('CreateMarcaUsecase', () => {
  test('Should throw if description was not provided', async () => {
    const { sut } = makeSut()
    const promise = sut.execute({ description: '' })
    await expect(promise).rejects.toThrow(EntityValidationError)
  })
})
