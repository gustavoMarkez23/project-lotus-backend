import { type CreateGrupoRepository } from '@/application/protocols/grupo/create-grupo-repository'
import { GrupoOutputMapper, type InputCreateGrupoDto, type OutputGrupo } from '@/domain/dtos/module-estoque/grupo-dtos'
import { GrupoEntity } from '@/domain/entities/module-estoque/grupo.entity'
import { type CreateGrupo } from '@/domain/protocols/module-estoque/grupo/create-grupo'

export class CreateGrupoUsecase implements CreateGrupo {
  constructor (private readonly createEntityRepository: CreateGrupoRepository) {}
  async execute (input: InputCreateGrupoDto): Promise<OutputGrupo> {
    const entity = new GrupoEntity(input)
    const grupo = await this.createEntityRepository.create(entity.toJSON())
    return GrupoOutputMapper(grupo)
  }
}
