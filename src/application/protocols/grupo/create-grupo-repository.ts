import { type CreateGrupoRepositoryDto } from '@/domain/dtos/module-estoque/grupo-dtos'
import { type GrupoEntity } from '@/domain/entities/module-estoque/grupo.entity'

export interface CreateGrupoRepository {
  create(data: CreateGrupoRepositoryDto): Promise<GrupoEntity>
}
