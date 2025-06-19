import { type CompraEntity } from '@/domain/entities/module-estoque/compra.entity'

export interface CreateCompraRepository {
  create(data: CompraEntity): Promise<CompraEntity>
}
