import { type CreateNaturezaOperacaoRepository } from '@/application/protocols/natureza-operacao/create-natureza-operacao-repository'
import { type CreateNaturezaOperacaoRepositoryDto } from '@/domain/dtos/module-common/natureza-operacao-dtos'
import { type NaturezaOperacaoEntity } from '@/domain/entities/module-common/natureza-operacao.entity'
import { NaturezaOperacaoModelMapper } from '@/infra/database/repositories/natureza-operacao/natureza-operacao-model-mapper'
import { type GetNaturezaOperacaoRepository } from '@/application/protocols/natureza-operacao/get-natureza-operacao-repository'
import { type UpdateNaturezaOperacaoRepository } from '@/application/protocols/natureza-operacao/update-natureza-operacao-repository'
import { type SearchNaturezaOperacaoRepository } from '@/application/protocols/natureza-operacao'
import { type NaturezaOperacaoSearchParams } from '@/application/shared/search/natureza-operacao/natureza-operacao-search-params'
import { NaturezaOperacaoSearchResult } from '@/application/shared/search/natureza-operacao/natureza-operacao-search-result'
import { PrismaBaseRepository } from '@/infra/database/repositories/common/prisma-base-repositoy'

export class NaturezaOperacaoPrismaRepository extends PrismaBaseRepository implements CreateNaturezaOperacaoRepository, GetNaturezaOperacaoRepository, UpdateNaturezaOperacaoRepository, SearchNaturezaOperacaoRepository {
  async create (data: CreateNaturezaOperacaoRepositoryDto): Promise<NaturezaOperacaoEntity> {
    const naturezaOperacaoModel = await this.context.naturezaOperacao.create({ data })
    return NaturezaOperacaoModelMapper(naturezaOperacaoModel)
  }

  async findById (id: number): Promise<NaturezaOperacaoEntity | null> {
    const model = await this.context.naturezaOperacao.findUnique({ where: { id } })
    if (model) { return NaturezaOperacaoModelMapper(model) }
    return null
  }

  async update (data: NaturezaOperacaoEntity, id: number): Promise<void> {
    await this.context.naturezaOperacao.update({
      where: { id },
      data: {
        descricao: data.descricao,
        cfop: data.cfop,
        active: data.active,
        createdAt: data.createdAt,
        deletedAt: data.deletedAt,
        updatedAt: data.updatedAt
      }
    })
  }

  async search (props: NaturezaOperacaoSearchParams): Promise<NaturezaOperacaoSearchResult> {
    const { sort, sortDir, page, perPage, skip, filters } = props

    const where = this.buildPrismaWhere(filters)

    const [count, models] = await Promise.all([
      this.context.naturezaOperacao.count({ where: filters }),
      this.context.naturezaOperacao.findMany({
        where,
        orderBy: { [sort!]: sortDir! },
        skip,
        take: perPage
      })
    ])
    return new NaturezaOperacaoSearchResult({
      items: models.map(NaturezaOperacaoModelMapper),
      total: count,
      currentPage: page,
      perPage,
      sort,
      sortDir
    })
  }
}
