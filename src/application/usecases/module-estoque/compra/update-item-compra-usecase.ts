import { CompraOutputMapper, type OutputCompra } from '@/domain/dtos/module-estoque/compra-dtos'
import { BaseCompraUpdateUsecase } from '@/application/usecases/module-estoque/compra/base-compra-usecase'
import { type UpdateItemCompra } from '@/domain/protocols/module-estoque/compra/update-item-compra'
import { type InputUpdateItemCompraDto } from '@/domain/dtos/module-estoque/compra-item-dtos'

export class UpdateItemCompraUsecase extends BaseCompraUpdateUsecase implements UpdateItemCompra {
  async execute (input: InputUpdateItemCompraDto): Promise<OutputCompra> {
    const { idCompra, item } = input
    const compra = await this.getEntity(idCompra)
    compra.updateItem(item.idItem, item.quantidade, item.valorUnitario)
    await this.updateCompra(compra, idCompra)
    return CompraOutputMapper(compra)
  }
}
