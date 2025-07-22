import { BaseCompraUsecase } from '@/application/usecases/module-estoque/compra/base-compra-usecase'
import { CompraOutputMapper, type OutputCompra } from '@/domain/dtos/module-estoque/compra-dtos'
import { type GetCompra } from '@/domain/protocols/module-estoque/compra'

export class GetCompraUsecase extends BaseCompraUsecase implements GetCompra {
  async execute (input: number): Promise<OutputCompra> {
    const compraEntity = await this.getEntity(input)
    return CompraOutputMapper(compraEntity)
  }
}
