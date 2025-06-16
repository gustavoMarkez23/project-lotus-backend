import { Entity } from '../module-common/entity'

export interface CompraItemProps {
  id?: number | null
  idProduto: number
  quantidade: number
  valorUnitario: number
}

export class CompraItemEntity extends Entity<CompraItemProps> {
}
