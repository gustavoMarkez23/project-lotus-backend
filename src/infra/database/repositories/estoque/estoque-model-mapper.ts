import { EstoqueEntity } from '@/domain/entities/module-estoque/estoque.entity'
import { type Estoque } from '@prisma/client'

export const EstoqueModelMapper = (data: Estoque): EstoqueEntity => (new EstoqueEntity({ ...data, quantidade: Number(data.quantidade) }))
