import { type PrismaService } from '@/infra/database/prisma/prisma.service'
import { UnidadeMedidaModelMapper } from '@/infra/database/repositories/unidade-medida/unidade-medida-model-mapper'
import { type CreateUnidadeMedidaRepository } from '@/application/protocols/unidade-medida/create-unidade-medida-repository'
import { type CreateUnidadeMedidaRepositoryDto } from '@/domain/dtos/module-estoque/unidade-medida-dtos'
import { type UnidadeMedidaEntity } from '@/domain/entities/module-estoque/unidade-medida.entity'
import { type GetUnidadeMedidaRepository } from '@/application/protocols/unidade-medida/get-unidade-medida-repository'
import { type UpdateUnidadeMedidaRepository } from '@/application/protocols/unidade-medida/update-unidade-medida-repository'
import { type SearchUnidadeMedidaRepository } from '@/application/protocols/unidade-medida/search-unidade-medida-repository'
import { type UnidadeMedidaSearchParams } from '@/application/shared/search/unidade-medida/unidade-medida-search-params'
import { UnidadeMedidaSearchResult } from '@/application/shared/search/unidade-medida/unidade-medida-search-result'

export class UnidadeMedidaPrismaRepository implements CreateUnidadeMedidaRepository, GetUnidadeMedidaRepository, UpdateUnidadeMedidaRepository, SearchUnidadeMedidaRepository {
  constructor (private readonly prismaService: PrismaService) {}
  async create (data: CreateUnidadeMedidaRepositoryDto): Promise<UnidadeMedidaEntity> {
    const unidadeMedidaModel = await this.prismaService.unidadeMedida.create({ data })
    return UnidadeMedidaModelMapper(unidadeMedidaModel)
  }

  async findByCodigo (codigo: string): Promise<UnidadeMedidaEntity | null> {
    const model = await this.prismaService.unidadeMedida.findUnique({ where: { codigo } })
    if (model) { return UnidadeMedidaModelMapper(model) }
    return null
  }

  async search (props: UnidadeMedidaSearchParams): Promise<UnidadeMedidaSearchResult> {
    const { sort, sortDir, page, perPage, skip, filters } = props
    const [count, models] = await this.prismaService.$transaction([
      this.prismaService.unidadeMedida.count({ where: filters }),
      this.prismaService.unidadeMedida.findMany({
        where: filters,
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

  async update (data: UnidadeMedidaEntity, codigo: string): Promise<void> {
    await this.prismaService.unidadeMedida.update({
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
}
