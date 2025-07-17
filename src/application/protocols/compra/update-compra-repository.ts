import { type CompraEntity } from '@/domain/entities/module-estoque/compra.entity'

export interface UpdateCompraRepository {
  update(data: CompraEntity, id: number): Promise<CompraEntity>
}
