import { type CreateProdutoRepositoryDto } from '@/domain/dtos/module-common/produto-dtos'
import { type ProdutoEntity } from '@/domain/entities/module-common/produto.entity'
import { type CreateProdutoRepository } from '@/application/protocols/produto/create-produto-repository'
import { type PrismaService } from '@/infra/database/prisma/prisma.service'
import { ProdutoModelMapper } from '@/infra/database/repositories/produtos/produto-model-mapper'
import { type GetProdutoRepository, type SearchProdutoRepository, type UpdateProdutoRepository } from '@/application/protocols/produto'
import { type ProdutoSearchParams } from '@/application/shared/search/produto/produto-search-params'
import { ProdutoSearchResult } from '@/application/shared/search/produto/produto-search-result'
import { PrismaBaseRepository } from '@/infra/database/repositories/common/prisma-base-repositoy'

export class ProdutoPrismaRepository extends PrismaBaseRepository implements CreateProdutoRepository, GetProdutoRepository, UpdateProdutoRepository, SearchProdutoRepository {
  constructor (private readonly prismaService: PrismaService) {
    super()
  }

  async create (data: CreateProdutoRepositoryDto): Promise<ProdutoEntity> {
    const model = await this.prismaService.produto.create({ data })
    return ProdutoModelMapper(model)
  }

  async findById (id: number): Promise<ProdutoEntity | null> {
    const model = await this.prismaService.produto.findUnique({ where: { id } })
    if (model) return ProdutoModelMapper(model)
    return null
  }

  async search (props: ProdutoSearchParams): Promise<ProdutoSearchResult> {
    const { sort, sortDir, page, perPage, skip, filters, joins } = props

    const include: Record<string, boolean> = {}
    if (joins.includes('grupo')) include.grupo = true
    if (joins.includes('marca')) include.marca = true

    const where = this.buildPrismaWhere(filters, {
      grupo: 'idGrupo',
      marca: 'idMarca'
    })

    const [count, models] = await this.prismaService.$transaction([
      this.prismaService.produto.count({ where }),
      this.prismaService.produto.findMany({
        where,
        orderBy: { [sort!]: sortDir! },
        skip,
        take: perPage,
        include
      })
    ])
    return new ProdutoSearchResult({
      items: models.map(ProdutoModelMapper),
      total: count,
      currentPage: page,
      perPage,
      sort,
      sortDir
    })
  }

  async update (data: ProdutoEntity, id: number): Promise<void> {
    await this.prismaService.produto.update({
      where: { id },
      data: {
        descricao: data.descricao,
        codigoBarra: data.codigoBarra,
        idGrupo: data.idGrupo,
        idMarca: data.idMarca,
        idUnidadeMedida: data.idUnidadeMedida,
        margemLucro: data.margemLucro,
        valorCusto: data.valorCusto,
        valorVendaPrazo: data.valorVendaPrazo,
        valorVendaVista: data.valorVendaVista,
        active: data.active,
        createdAt: data.createdAt,
        deletedAt: data.deletedAt,
        updatedAt: data.updatedAt
      }
    })
  }
}
