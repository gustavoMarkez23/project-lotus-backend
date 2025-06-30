import { type CompraEntity } from '@/domain/entities/module-estoque/compra.entity'

export interface GetCompraRepository {
  findById(id: number): Promise<CompraEntity | null>
}
