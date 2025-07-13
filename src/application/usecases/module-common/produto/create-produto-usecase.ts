import { type GetGrupoRepository } from '@/application/protocols/grupo/get-grupo-repository'
import { type GetMarcaRepository } from '@/application/protocols/marca/get-marca-repository'
import { type GetProdutoRepository } from '@/application/protocols/produto'
import { type CreateProdutoRepository } from '@/application/protocols/produto/create-produto-repository'
import { type GetUnidadeMedidaRepository } from '@/application/protocols/unidade-medida/get-unidade-medida-repository'
import { type InputCreateProdutoDto, type OutputProduto, ProdutoOutputMapper } from '@/domain/dtos/module-common/produto-dtos'
import { ProdutoEntity } from '@/domain/entities/module-common/produto.entity'
import { type CreateProduto } from '@/domain/protocols/module-common/produto/create-produto'
import { BaseProdutoCreateUpdateUsecase } from '@/application/usecases/module-common/produto/base-produto-usecase'

export class CreateProdutoUsecase extends BaseProdutoCreateUpdateUsecase implements CreateProduto {
  constructor (
    getProdutoRepository: GetProdutoRepository,
    getGrupoRepository: GetGrupoRepository,
    getMarcaRepository: GetMarcaRepository,
    getUnidadeMedidaRepository: GetUnidadeMedidaRepository,
    private readonly createProdutoRepository: CreateProdutoRepository
  ) {
    super(getProdutoRepository, getGrupoRepository, getMarcaRepository, getUnidadeMedidaRepository)
  }

  async execute (input: InputCreateProdutoDto): Promise<OutputProduto> {
    await this.validateGrupo(input.idGrupo)
    await this.validateMarca(input.idMarca)
    await this.validateUnidadeMedida(input.idUnidadeMedida)
    const entity = new ProdutoEntity(input)
    const produto = await this.createProdutoRepository.create(entity.toJSON())
    return ProdutoOutputMapper(produto)
  }
}
