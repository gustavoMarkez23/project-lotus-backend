import { type GrupoEntity } from '@/domain/entities/module-estoque/grupo.entity'

export interface GetGrupoRepository {
  findById(id: number): Promise<GrupoEntity | null>
}
