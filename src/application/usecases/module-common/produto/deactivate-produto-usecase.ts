import { type GetProdutoRepository, type UpdateProdutoRepository } from '@/application/protocols/produto'
import { BaseProdutoUsecase } from '@/application/usecases/module-common/produto/base-produto-usecase'
import { type DeactivateProduto } from '@/domain/protocols/module-common/produto/deactivate-produto'
import { type OutputProduto, ProdutoOutputMapper } from '@/domain/dtos/module-common/produto-dtos'

export class DeactivateProdutoUsecase extends BaseProdutoUsecase implements DeactivateProduto {
  constructor (
    getProdutoRepository: GetProdutoRepository,
    private readonly updateProdutoRepository: UpdateProdutoRepository
  ) {
    super(getProdutoRepository)
  }

  async execute (input: number): Promise<OutputProduto> {
    const entity = await this.getEntityOrThrow(input)
    entity.inactivate()
    await this.updateProdutoRepository.update(entity, input)
    return ProdutoOutputMapper(entity)
  }
}
