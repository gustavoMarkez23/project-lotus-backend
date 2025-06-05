import { MarcaEntity } from '@/domain/entities/module-estoque/marca.entity'
import { type Marca } from '@prisma/client'

export const MarcaModelMapper = (model: Marca): MarcaEntity => new MarcaEntity(model)
