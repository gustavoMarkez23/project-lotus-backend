import { type InputUpdateProdutoDto, type OutputProduto, ProdutoOutputMapper } from '@/domain/dtos/module-common/produto-dtos'
import { type UpdateProduto } from '@/domain/protocols/module-common/produto/update-produto'
import { type ProdutoEntity } from '@/domain/entities/module-common/produto.entity'
import { BaseProdutoCreateUpdateUsecase } from '@/application/usecases/module-common/produto/base-produto-usecase'
import { type GetGrupoRepository } from '@/application/protocols/grupo'
import { type GetMarcaRepository } from '@/application/protocols/marca'
import { type GetUnidadeMedidaRepository } from '@/application/protocols/unidade-medida'
import { type GetProdutoRepository, type UpdateProdutoRepository } from '@/application/protocols/produto'

export class UpdateProdutoUsecase extends BaseProdutoCreateUpdateUsecase implements UpdateProduto {
  constructor (
    getProdutoRepository: GetProdutoRepository,
    getGrupoRepository: GetGrupoRepository,
    getMarcaRepository: GetMarcaRepository,
    getUnidadeMedidaRepository: GetUnidadeMedidaRepository,
    private readonly updateProdutoRepository: UpdateProdutoRepository
  ) {
    super(getProdutoRepository, getGrupoRepository, getMarcaRepository, getUnidadeMedidaRepository)
  }

  async execute (input: InputUpdateProdutoDto): Promise<OutputProduto> {
    const entity = await this.getEntityOrThrow(input.id)
    entity.update(input)
    await this.validadeDatas(entity)
    await this.updateProdutoRepository.update(entity, input.id)
    return ProdutoOutputMapper(entity)
  }

  private async validadeDatas (entity: ProdutoEntity): Promise<void> {
    await this.validateGrupo(entity.idGrupo)
    await this.validateMarca(entity.idMarca)
    await this.validateUnidadeMedida(entity.idUnidadeMedida)
  }
}
