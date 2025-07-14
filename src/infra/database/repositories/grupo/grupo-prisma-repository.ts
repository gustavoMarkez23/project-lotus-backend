import { type PrismaService } from '@/infra/database/prisma/prisma.service'
import { GrupoModelMapper } from '@/infra/database/repositories/grupo/grupo-model-mapper'
import { type CreateGrupoRepository } from '@/application/protocols/grupo/create-grupo-repository'
import { type GrupoEntity } from '@/domain/entities/module-estoque/grupo.entity'
import { type CreateGrupoRepositoryDto } from '@/domain/dtos/module-estoque/grupo-dtos'
import { type GetGrupoRepository } from '@/application/protocols/grupo/get-grupo-repository'
import { type UpdateGrupoRepository } from '@/application/protocols/grupo/update-grupo-repository'
import { type SearchGrupoRepository } from '@/application/protocols/grupo'
import { type GrupoSearchParams } from '@/application/shared/search/grupo/grupo-search-params'
import { GrupoSearchResult } from '@/application/shared/search/grupo/grupo-search-result'
import { PrismaBaseRepository } from '@/infra/database/repositories/common/prisma-base-repositoy'

export class GrupoPrismaRepository extends PrismaBaseRepository implements CreateGrupoRepository, GetGrupoRepository, UpdateGrupoRepository, SearchGrupoRepository {
  constructor (private readonly prismaService: PrismaService) {
    super()
  }

  async create (data: CreateGrupoRepositoryDto): Promise<GrupoEntity> {
    const grupoModel = await this.prismaService.grupo.create({ data })
    return GrupoModelMapper(grupoModel)
  }

  async findById (id: number): Promise<GrupoEntity | null> {
    const grupoModel = await this.prismaService.grupo.findUnique({ where: { id } })
    if (grupoModel) { return GrupoModelMapper(grupoModel) }
    return null
  }

  async search (props: GrupoSearchParams): Promise<GrupoSearchResult> {
    const { sort, sortDir, page, perPage, skip, filters } = props

    const where = this.buildPrismaWhere(filters)

    const [count, models] = await this.prismaService.$transaction([
      this.prismaService.grupo.count({ where: filters }),
      this.prismaService.grupo.findMany({
        where,
        orderBy: { [sort!]: sortDir! },
        skip,
        take: perPage
      })
    ])
    return new GrupoSearchResult({
      items: models.map(GrupoModelMapper),
      total: count,
      currentPage: page,
      perPage,
      sort,
      sortDir
    })
  }

  async update (data: GrupoEntity, id: number): Promise<void> {
    await this.prismaService.grupo.update({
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
}
