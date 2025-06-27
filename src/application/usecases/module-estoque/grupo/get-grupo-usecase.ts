import { GrupoOutputMapper, type OutputGrupo } from '@/domain/dtos/module-estoque/grupo-dtos'
import { type GetGrupo } from '@/domain/protocols/module-estoque/grupo/get-grupo'
import { BaseGrupoUsecase } from '@/application/usecases/module-estoque/grupo/base-grupo-usecase'

export class GetGrupoUsecase extends BaseGrupoUsecase implements GetGrupo {
  async execute (id: number): Promise<OutputGrupo> {
    const output = await this.getEntity(id)
    return GrupoOutputMapper(output)
  }
}
