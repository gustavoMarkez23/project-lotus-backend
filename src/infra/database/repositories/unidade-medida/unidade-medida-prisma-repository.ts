import { UnidadeMedidaModelMapper } from '@/infra/database/repositories/unidade-medida/unidade-medida-model-mapper'
import { type CreateUnidadeMedidaRepositoryDto } from '@/domain/dtos/module-estoque/unidade-medida-dtos'
import { type UnidadeMedidaEntity } from '@/domain/entities/module-estoque/unidade-medida.entity'
import { type UnidadeMedidaSearchParams } from '@/application/shared/search/unidade-medida/unidade-medida-search-params'
import { UnidadeMedidaSearchResult } from '@/application/shared/search/unidade-medida/unidade-medida-search-result'
import { type CreateUnidadeMedidaRepository, type GetUnidadeMedidaRepository, type SearchUnidadeMedidaRepository, type UpdateUnidadeMedidaRepository } from '@/application/protocols/unidade-medida'
import { PrismaBaseRepository } from '@/infra/database/repositories/common/prisma-base-repositoy'

export class UnidadeMedidaPrismaRepository extends PrismaBaseRepository implements CreateUnidadeMedidaRepository, GetUnidadeMedidaRepository, UpdateUnidadeMedidaRepository, SearchUnidadeMedidaRepository {
  async create (data: CreateUnidadeMedidaRepositoryDto): Promise<UnidadeMedidaEntity> {
    const unidadeMedidaModel = await this.context.unidadeMedida.create({ data })
    return UnidadeMedidaModelMapper(unidadeMedidaModel)
  }

  async findByCodigo (codigo: string): Promise<UnidadeMedidaEntity | null> {
    const model = await this.context.unidadeMedida.findUnique({ where: { codigo } })
    if (model) { return UnidadeMedidaModelMapper(model) }
    return null
  }

  async update (data: UnidadeMedidaEntity, codigo: string): Promise<void> {
    await this.context.unidadeMedida.update({
      where: { codigo },
      data: {
        codigo: data.codigo,
        descricao: data.descricao,
        active: data.active,
        createdAt: data.createdAt,
        deletedAt: data.deletedAt,
        updatedAt: data.updatedAt
      }
    })
  }

  async search (props: UnidadeMedidaSearchParams): Promise<UnidadeMedidaSearchResult> {
    const { sort, sortDir, page, perPage, skip, filters } = props

    const where = this.buildPrismaWhere(filters)

    const [count, models] = await Promise.all([
      this.context.unidadeMedida.count({ where: filters }),
      this.context.unidadeMedida.findMany({
        where,
        orderBy: { [sort!]: sortDir! },
        skip,
        take: perPage
      })
    ])
    return new UnidadeMedidaSearchResult({
      items: models.map(UnidadeMedidaModelMapper),
      total: count,
      currentPage: page,
      perPage,
      sort,
      sortDir
    })
  }
}
