import { type PrismaService } from '@/infra/database/prisma/prisma.service'
import { GrupoModelMapper } from '@/infra/database/repositories/grupo/grupo-model-mapper'
import { type CreateGrupoRepository } from '@/application/protocols/grupo/create-grupo-repository'
import { type GrupoEntity } from '@/domain/entities/module-estoque/grupo.entity'
import { type CreateGrupoRepositoryDto } from '@/domain/dtos/module-estoque/grupo-dtos'
import { type GetGrupoRepository } from '@/application/protocols/grupo/get-grupo-repository'
import { type UpdateGrupoRepository } from '@/application/protocols/grupo/update-grupo-repository'

export class GrupoPrismaRepository implements CreateGrupoRepository, GetGrupoRepository, UpdateGrupoRepository {
  constructor (private readonly prismaService: PrismaService) {}
  async create (data: CreateGrupoRepositoryDto): Promise<GrupoEntity> {
    const grupoModel = await this.prismaService.grupo.create({ data })
    return GrupoModelMapper(grupoModel)
  }

  async findById (id: number): Promise<GrupoEntity | null> {
    const grupoModel = await this.prismaService.grupo.findUnique({ where: { id } })
    if (grupoModel) { return GrupoModelMapper(grupoModel) }
    return null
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
