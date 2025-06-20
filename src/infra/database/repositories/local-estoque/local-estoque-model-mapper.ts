import { LocalEstoqueEntity } from '@/domain/entities/module-estoque/local-estoque.entity'
import { type LocalEstoque } from '@prisma/client'

export const LocalEstoqueModelMapper = (model: LocalEstoque): LocalEstoqueEntity => new LocalEstoqueEntity(model)
