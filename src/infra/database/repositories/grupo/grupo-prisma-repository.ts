import { type PrismaService } from '@/infra/database/prisma/prisma.service'
import { GrupoModelMapper } from '@/infra/database/repositories/grupo/grupo-model-mapper'
import { type CreateGrupoRepository } from '@/application/protocols/grupo/create-grupo-repository'
import { type GrupoEntity } from '@/domain/entities/module-estoque/grupo.entity'
import { type CreateGrupoRepositoryDto } from '@/domain/dtos/module-estoque/grupo-dtos'

export class GrupoPrismaRepository implements CreateGrupoRepository {
  constructor (private readonly prismaService: PrismaService) {}
  async create (data: CreateGrupoRepositoryDto): Promise<GrupoEntity> {
    const grupoModel = await this.prismaService.grupo.create({ data })
    return GrupoModelMapper(grupoModel)
  }
}
