import { type InputCreateCompraDto } from '@/domain/dtos/module-estoque/compra-dtos'
import { CompraEntity } from '@/domain/entities/module-estoque/compra.entity'
import { CompraItemEntity } from '@/domain/entities/module-estoque/compra-item.entity'

export class CompraBuilder {
  static build (input: InputCreateCompraDto): CompraEntity {
    const { itens, ...compra } = input
    const itensEntity: CompraItemEntity[] = itens?.map(item => new CompraItemEntity(item)) ?? []
    return new CompraEntity({ ...compra, itens: itensEntity })
  }
}
