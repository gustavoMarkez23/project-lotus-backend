import { type GetProdutoRepository } from '@/application/protocols/produto/get-produto-repository'
import { type OutputProduto, ProdutoOutputMapper } from '@/domain/dtos/module-common/produto-dtos'
import { NotFoundError } from '@/domain/errors/not-found-error'
import { type GetProduto } from '@/domain/protocols/module-common/produto'

export class GetProdutoUsecase implements GetProduto {
  constructor (private readonly getProdutoRepository: GetProdutoRepository) {}
  async execute (input: number): Promise<OutputProduto> {
    const entity = await this.getProdutoRepository.findById(input)
    if (!entity) throw new NotFoundError(`Produto not found using ID ${input}`)
    return ProdutoOutputMapper(entity)
  }
}
