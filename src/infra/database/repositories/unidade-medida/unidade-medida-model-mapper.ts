import { UnidadeMedidaEntity } from '@/domain/entities/module-estoque/unidade-medida.entity'
import { type UnidadeMedida } from '@prisma/client'

export const UnidadeMedidaModelMapper = (model: UnidadeMedida): UnidadeMedidaEntity => new UnidadeMedidaEntity(model)
