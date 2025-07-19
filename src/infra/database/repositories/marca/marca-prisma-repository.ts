import { type CreateMarcaRepositoryDto } from '@/domain/dtos/module-estoque/marca-dtos'
import { type MarcaEntity } from '@/domain/entities/module-estoque/marca.entity'
import { type CreateMarcaRepository, type GetMarcaRepository, type SearchMarcaRepository, type UpdateMarcaRepository } from '@/application/protocols/marca'
import { type MarcaSearchParams } from '@/application/shared/search/marca/marca-search-params'
import { MarcaSearchResult } from '@/application/shared/search/marca/marca-search-result'
import { MarcaModelMapper } from '@/infra/database/repositories/marca/marca-model-mapper'
import { PrismaBaseRepository } from '@/infra/database/repositories/common/prisma-base-repositoy'

export class MarcaPrismaRepository extends PrismaBaseRepository implements CreateMarcaRepository, GetMarcaRepository, UpdateMarcaRepository, SearchMarcaRepository {
  async create (data: CreateMarcaRepositoryDto): Promise<MarcaEntity> {
    const marcaModel = await this.context.marca.create({ data })
    return MarcaModelMapper(marcaModel)
  }

  async findById (id: number): Promise<MarcaEntity | null> {
    const model = await this.context.marca.findUnique({ where: { id } })
    if (model) { return MarcaModelMapper(model) }
    return null
  }

  async update (data: MarcaEntity, id: number): Promise<void> {
    await this.context.marca.update({
      where: { id },
      data: {
        descricao: data.descricao,
        active: data.active,
        createdAt: data.createdAt,
        deletedAt: data.deletedAt,
        updatedAt: data.updatedAt
      }
    })
  }

  async search (props: MarcaSearchParams): Promise<MarcaSearchResult> {
    const { sort, sortDir, page, perPage, skip, filters } = props

    const where = this.buildPrismaWhere(filters)

    const [count, models] = await Promise.all([
      this.context.marca.count({ where: filters }),
      this.context.marca.findMany({
        where,
        orderBy: { [sort!]: sortDir! },
        skip,
        take: perPage
      })
    ])
    return new MarcaSearchResult({
      items: models.map(MarcaModelMapper),
      total: count,
      currentPage: page,
      perPage,
      sort,
      sortDir
    })
  }
}
