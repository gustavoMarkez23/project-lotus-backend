import { type GetGrupoRepository } from '@/application/protocols/grupo/get-grupo-repository'
import { type GetMarcaRepository } from '@/application/protocols/marca/get-marca-repository'
import { type GetProdutoRepository } from '@/application/protocols/produto'
import { type CreateProdutoRepository } from '@/application/protocols/produto/create-produto-repository'
import { type GetUnidadeMedidaRepository } from '@/application/protocols/unidade-medida/get-unidade-medida-repository'
import { type InputCreateProdutoDto, type OutputProduto, ProdutoOutputMapper } from '@/domain/dtos/module-common/produto-dtos'
import { ProdutoEntity } from '@/domain/entities/module-common/produto.entity'
import { type CreateProduto } from '@/domain/protocols/module-common/produto/create-produto'
import { BaseProdutoUsecase } from '@/application/usecases/module-common/produto/base-produto-usecase'

export class CreateProdutoUsecase extends BaseProdutoUsecase implements CreateProduto {
  constructor (
    getGrupoRepository: GetGrupoRepository,
    getMarcaRepository: GetMarcaRepository,
    getUnidadeMedidaRepository: GetUnidadeMedidaRepository,
    getProdutoRepository: GetProdutoRepository,
    private readonly createProdutoRepository: CreateProdutoRepository
  ) {
    super(getGrupoRepository, getMarcaRepository, getUnidadeMedidaRepository, getProdutoRepository)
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
