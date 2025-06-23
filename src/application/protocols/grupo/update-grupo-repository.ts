import { type GrupoEntity } from '@/domain/entities/module-estoque/grupo.entity'

export interface UpdateGrupoRepository {
  update(data: GrupoEntity, id: number): Promise<void>
}
