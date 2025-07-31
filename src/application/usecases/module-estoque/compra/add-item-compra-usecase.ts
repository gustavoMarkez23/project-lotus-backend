import { type AddItemCompra } from '@/domain/protocols/module-estoque/compra'
import { BaseCompraUpdateUsecase } from '@/application/usecases/module-estoque/compra/base-compra-usecase'
import { type GetCompraRepository } from '@/application/protocols/compra/get-compra-repository'
import { type UpdateCompraRepository } from '@/application/protocols/compra/update-compra-repository'
import { CompraOutputMapper, type OutputCompra } from '@/domain/dtos/module-estoque/compra-dtos'
import { type ValidateCompraItem } from '@/domain/protocols/module-estoque/compra/validate-compra-item'
import { type InputAddItemCompraDto } from '@/domain/dtos/module-estoque/compra-item-dtos'

export class AddItemCompraUsecase extends BaseCompraUpdateUsecase implements AddItemCompra {
  constructor (
    getCompraRepository: GetCompraRepository,
    private readonly validadeCompraItemHandler: ValidateCompraItem,
    updateCompraRepository: UpdateCompraRepository
  ) {
    super(getCompraRepository, updateCompraRepository)
  }

  async execute (input: InputAddItemCompraDto): Promise<OutputCompra> {
    const { idCompra, itens } = input
    const compra = await this.getEntity(idCompra)
    await this.validadeCompraItemHandler.handle(itens)
    for (const item of itens) { compra.addItem(item.idProduto, item.quantidade, item.valorUnitario) }

    await this.updateCompra(compra, idCompra)
    return CompraOutputMapper(compra)
  }
}
