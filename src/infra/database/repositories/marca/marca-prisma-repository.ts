import { type CreateMarcaRepository } from '@/application/protocols/marca/create-marca-repository'
import { type CreateMarcaRepositoryDto } from '@/domain/dtos/module-estoque/marca-dtos'
import { type MarcaEntity } from '@/domain/entities/module-estoque/marca.entity'
import { type PrismaService } from '@/infra/database/prisma/prisma.service'
import { MarcaModelMapper } from './marca-model-mapper'
import { type GetMarcaRepository } from '@/application/protocols/marca/get-marca-repository'
import { type UpdateMarcaRepository } from '@/application/protocols/marca/update-marca-repository'

export class MarcaPrismaRepository implements CreateMarcaRepository, GetMarcaRepository, UpdateMarcaRepository {
  constructor (private readonly prismaService: PrismaService) {}
  async create (data: CreateMarcaRepositoryDto): Promise<MarcaEntity> {
    const marcaModel = await this.prismaService.marca.create({ data })
    return MarcaModelMapper(marcaModel)
  }

  async findById (id: number): Promise<MarcaEntity | null> {
    const model = await this.prismaService.marca.findUnique({ where: { id } })
    if (model) { return MarcaModelMapper(model) }
    return null
  }

  async update (data: MarcaEntity, id: number): Promise<void> {
    await this.prismaService.marca.update({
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
