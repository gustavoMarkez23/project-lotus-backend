import { type PrismaService } from '@/infra/database/prisma/prisma.service'
import { UnidadeMedidaModelMapper } from '@/infra/database/repositories/unidade-medida/unidade-medida-model-mapper'
import { type CreateUnidadeMedidaRepository } from '@/application/protocols/unidade-medida/create-unidade-medida-repository'
import { type CreateUnidadeMedidaRepositoryDto } from '@/domain/dtos/module-estoque/unidade-medida-dtos'
import { type UnidadeMedidaEntity } from '@/domain/entities/module-estoque/unidade-medida.entity'

export class UnidadeMedidaPrismaRepository implements CreateUnidadeMedidaRepository {
  constructor (private readonly prismaService: PrismaService) {}
  async create (data: CreateUnidadeMedidaRepositoryDto): Promise<UnidadeMedidaEntity> {
    const unidadeMedidaModel = await this.prismaService.unidadeMedida.create({ data })
    return UnidadeMedidaModelMapper(unidadeMedidaModel)
  }
}
