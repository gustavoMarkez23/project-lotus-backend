import { type CompraItemEntity } from '@/domain/entities/module-estoque/compra-item.entity'
import { type CompraEntity } from '@/domain/entities/module-estoque/compra.entity'

export interface AddNewItemsCompraRepository {
  addItems(compra: CompraEntity, items: CompraItemEntity[], id: number): Promise<void>
}
