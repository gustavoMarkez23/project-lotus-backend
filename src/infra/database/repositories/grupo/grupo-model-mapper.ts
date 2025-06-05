import { GrupoEntity } from '@/domain/entities/module-estoque/grupo.entity'
import { type Grupo } from '@prisma/client'

export const GrupoModelMapper = (model: Grupo): GrupoEntity => new GrupoEntity(model)
