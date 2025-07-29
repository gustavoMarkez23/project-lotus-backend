import { type CompraItemProps } from '@/domain/entities/module-estoque/compra-item.entity'
import { type EventHandler } from '@/domain/protocols/module-common/event-handler'

export interface ValidateCompraItem extends EventHandler<CompraItemProps[]> {}
