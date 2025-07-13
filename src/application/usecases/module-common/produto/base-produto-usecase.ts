import { type ProdutoEntity } from '@/domain/entities/module-common/produto.entity'
import { NotFoundError } from '@/domain/errors/not-found-error'
import { type GetGrupoRepository } from '@/application/protocols/grupo'
import { type GetMarcaRepository } from '@/application/protocols/marca'
import { type GetProdutoRepository } from '@/application/protocols/produto'
import { type GetUnidadeMedidaRepository } from '@/application/protocols/unidade-medida'

export abstract class BaseProdutoUsecase {
  constructor (
    private readonly getProdutoRepository: GetProdutoRepository
  ) {}

  protected async getEntityOrThrow (id: number): Promise<ProdutoEntity> {
    const entity = await this.getProdutoRepository.findById(id)
    if (!entity) throw new NotFoundError(`Produto not found using ID ${id}`)
    return entity
  }
}

export abstract class BaseProdutoCreateUpdateUsecase extends BaseProdutoUsecase {
  constructor (
    getProdutoRepository: GetProdutoRepository,
    private readonly getGrupoRepository: GetGrupoRepository,
    private readonly getMarcaRepository: GetMarcaRepository,
    private readonly getUnidadeMedidaRepository: GetUnidadeMedidaRepository
  ) {
    super(getProdutoRepository)
  }

  protected async validateGrupo (idGrupo: number): Promise<void> {
    const grupo = await this.getGrupoRepository.findById(idGrupo)
    if (!grupo) throw new NotFoundError(`Grupo not found using ID ${idGrupo}`)
  }

  protected async validateMarca (idMarca: number): Promise<void> {
    const marca = await this.getMarcaRepository.findById(idMarca)
    if (!marca) throw new NotFoundError(`Marca not found using ID ${idMarca}`)
  }

  protected async validateUnidadeMedida (codigoUnidadeMedida: string): Promise<void> {
    const unidadeMedida = await this.getUnidadeMedidaRepository.findByCodigo(codigoUnidadeMedida)
    if (!unidadeMedida) throw new NotFoundError(`UnidadeMedida not found using code ${codigoUnidadeMedida}`)
  }
}
