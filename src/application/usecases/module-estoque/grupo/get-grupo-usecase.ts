import { type GetGrupoRepository } from '@/application/protocols/grupo/get-grupo-repository'
import { GrupoOutputMapper, type OutputGrupo } from '@/domain/dtos/module-estoque/grupo-dtos'
import { type GetGrupo } from '@/domain/protocols/module-estoque/grupo/get-grupo'

export class GetGrupoUsecase implements GetGrupo {
  constructor (private readonly getGrupoRepository: GetGrupoRepository) {}
  async execute (id: number): Promise<OutputGrupo | null> {
    const output = await this.getGrupoRepository.findById(id)
    if (output) { return GrupoOutputMapper(output) }
    return null
  }
}
