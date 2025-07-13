import { type GetProdutoRepository, type UpdateProdutoRepository } from '@/application/protocols/produto'
import { BaseProdutoUsecase } from '@/application/usecases/module-common/produto/base-produto-usecase'
import { type ActivateProduto } from '@/domain/protocols/module-common/produto/activate-produto'
import { type OutputProduto, ProdutoOutputMapper } from '@/domain/dtos/module-common/produto-dtos'

export class ActivateProdutoUsecase extends BaseProdutoUsecase implements ActivateProduto {
  constructor (
    getProdutoRepository: GetProdutoRepository,
    private readonly updateProdutoRepository: UpdateProdutoRepository
  ) {
    super(getProdutoRepository)
  }

  async execute (input: number): Promise<OutputProduto> {
    const entity = await this.getEntityOrThrow(input)
    entity.activate()
    await this.updateProdutoRepository.update(entity, input)
    return ProdutoOutputMapper(entity)
  }
}
