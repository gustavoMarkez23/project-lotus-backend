import { type PrismaService } from '@/infra/database/prisma/prisma.service'
import { type CreateNaturezaOperacaoRepository } from '@/application/protocols/natureza-operacao/create-natureza-operacao-repository'
import { type CreateNaturezaOperacaoRepositoryDto } from '@/domain/dtos/module-common/natureza-operacao-dtos'
import { type NaturezaOperacaoEntity } from '@/domain/entities/module-common/natureza-operacao.entity'
import { NaturezaOperacaoModelMapper } from '@/infra/database/repositories/natureza-operacao/natureza-operacao-model-mapper'

export class NaturezaOperacaoPrismaRepository implements CreateNaturezaOperacaoRepository {
  constructor (private readonly prismaService: PrismaService) {}
  async create (data: CreateNaturezaOperacaoRepositoryDto): Promise<NaturezaOperacaoEntity> {
    const naturezaOperacaoModel = await this.prismaService.naturezaOperacao.create({ data })
    return NaturezaOperacaoModelMapper(naturezaOperacaoModel)
  }
}
