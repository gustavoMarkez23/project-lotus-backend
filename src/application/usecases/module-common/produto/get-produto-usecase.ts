import { type OutputProduto, ProdutoOutputMapper } from '@/domain/dtos/module-common/produto-dtos'
import { type GetProduto } from '@/domain/protocols/module-common/produto'
import { BaseProdutoUsecase } from '@/application/usecases/module-common/produto/base-produto-usecase'

export class GetProdutoUsecase extends BaseProdutoUsecase implements GetProduto {
  async execute (input: number): Promise<OutputProduto> {
    const entity = await this.getEntityOrThrow(input)
    return ProdutoOutputMapper(entity)
  }
}
