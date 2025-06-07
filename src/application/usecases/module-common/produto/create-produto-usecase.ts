import { type GetGrupoRepository } from '@/application/protocols/grupo/get-grupo-repository'
import { type GetMarcaRepository } from '@/application/protocols/marca/get-marca-repository'
import { type CreateProdutoRepository } from '@/application/protocols/produto/create-produto-repository'
import { type GetUnidadeMedidaRepository } from '@/application/protocols/unidade-medida/get-unidade-medida-repository'
import { type InputCreateProdutoDto, type OutputProduto, ProdutoOutputMapper } from '@/domain/dtos/module-common/produto-dtos'
import { ProdutoEntity } from '@/domain/entities/module-common/produto.entity'
import { NotFoundError } from '@/domain/errors/not-found-error'
import { type CreateProduto } from '@/domain/protocols/module-common/produto/create-produto'

export class CreateProdutoUsecase implements CreateProduto {
  constructor (
    private readonly getGrupoRepository: GetGrupoRepository,
    private readonly getMarcaRepository: GetMarcaRepository,
    private readonly getUnidadeMedidaRepository: GetUnidadeMedidaRepository,
    private readonly createProdutoRepository: CreateProdutoRepository
  ) {}

  async execute (input: InputCreateProdutoDto): Promise<OutputProduto> {
    await this.validateGrupo(input.idGrupo)
    await this.validateMarca(input.idMarca)
    await this.validateUnidadeMedida(input.idUnidadeMedida)
    const entity = new ProdutoEntity(input)
    const produto = await this.createProdutoRepository.create(entity.toJSON())
    return ProdutoOutputMapper(produto)
  }

  private async validateGrupo (idGrupo: number): Promise<void> {
    const grupo = await this.getGrupoRepository.findById(idGrupo)
    if (!grupo) throw new NotFoundError(`Grupo not found using ID ${idGrupo}`)
  }

  private async validateMarca (idMarca: number): Promise<void> {
    const marca = await this.getMarcaRepository.findById(idMarca)
    if (!marca) throw new NotFoundError(`Marca not found using ID ${idMarca}`)
  }

  private async validateUnidadeMedida (codigoUnidadeMedida: string): Promise<void> {
    const unidadeMedida = await this.getUnidadeMedidaRepository.findByCodigo(codigoUnidadeMedida)
    if (!unidadeMedida) throw new NotFoundError(`UnidadeMedida not found using code ${codigoUnidadeMedida}`)
  }
}
