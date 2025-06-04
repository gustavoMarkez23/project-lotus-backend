import { type CreateMarcaRepository } from '@/application/protocols/marca/create-marca-repository'
import { type InputCreateMarcaDto, MarcaOutputMapper, type OutputMarca } from '@/domain/dtos/module-estoque/marca-dtos'
import { MarcaEntity } from '@/domain/entities/module-estoque/marca.entity'
import { type CreateMarca } from '@/domain/protocols/module-estoque/marca/create-marca'

export class CreateMarcaUsecase implements CreateMarca {
  constructor (private readonly createEntityRepository: CreateMarcaRepository) {}
  async execute (input: InputCreateMarcaDto): Promise<OutputMarca> {
    const entity = new MarcaEntity(input)
    const marca = await this.createEntityRepository.create(entity.toJSON())
    return MarcaOutputMapper(marca)
  }
}
