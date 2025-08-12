import { type AddItemCompra } from '@/domain/protocols/module-estoque/compra'
import { BaseCompraUsecase } from '@/application/usecases/module-estoque/compra/base-compra-usecase'
import { type GetCompraRepository } from '@/application/protocols/compra/get-compra-repository'
import { CompraOutputMapper, type OutputCompra } from '@/domain/dtos/module-estoque/compra-dtos'
import { type ValidateCompraItem } from '@/domain/protocols/module-estoque/compra/validate-compra-item'
import { type InputAddItemCompraDto } from '@/domain/dtos/module-estoque/compra-item-dtos'
import { type AddNewItemsCompraRepository } from '@/application/protocols/compra/add-new-items-compra-repository'

export class AddItemCompraUsecase extends BaseCompraUsecase implements AddItemCompra {
  constructor (
    getCompraRepository: GetCompraRepository,
    private readonly validadeCompraItemHandler: ValidateCompraItem,
    private readonly addNewItemsCompraRepository: AddNewItemsCompraRepository
  ) {
    super(getCompraRepository)
  }

  async execute (input: InputAddItemCompraDto): Promise<OutputCompra> {
    const { idCompra, itens } = input
    const compra = await this.getEntity(idCompra)
    await this.validadeCompraItemHandler.handle(itens)
    for (const item of itens) { compra.addItem(item.idProduto, item.quantidade, item.valorUnitario) }
    const newItems = compra.itens.filter(item => !item.id)

    await this.addNewItemsCompraRepository.addItems(compra, newItems, idCompra)
    return CompraOutputMapper(compra)
  }
}
