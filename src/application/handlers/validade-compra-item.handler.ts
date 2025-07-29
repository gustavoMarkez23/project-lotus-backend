import { type CompraItemProps } from '@/domain/entities/module-estoque/compra-item.entity'
import { type ValidateCompraItem } from '@/domain/protocols/module-estoque/compra/validate-compra-item'
import { type GetManyProdutoRepository } from '@/application/protocols/produto'
import { NotFoundError } from '@/domain/errors/not-found-error'

export class ValidadeCompraItemHandler implements ValidateCompraItem {
  constructor (private readonly getManyProdutoRepository: GetManyProdutoRepository) {}
  async handle (input: CompraItemProps[]): Promise<void> {
    if (!input.length) return

    const idItens = input.map(item => item.idProduto)
    const foundItens = await this.getManyProdutoRepository.findManyById(idItens)
    const idFoundItens = foundItens.map(item => item.id)
    const notFoundItens = idItens.filter(id => !idFoundItens.includes(id))
    if (notFoundItens.length > 0) {
      throw new NotFoundError(`Produtos not found using IDs ${notFoundItens.join(', ')}`)
    }
  }
}
