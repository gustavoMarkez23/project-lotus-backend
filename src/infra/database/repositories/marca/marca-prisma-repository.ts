import { type CreateMarcaRepository } from '@/application/protocols/marca/create-marca-repository'
import { type CreateMarcaRepositoryDto } from '@/domain/dtos/module-estoque/marca-dtos'
import { type MarcaEntity } from '@/domain/entities/module-estoque/marca.entity'
import { type PrismaService } from '@/infra/database/prisma/prisma.service'
import { MarcaModelMapper } from './marca-model-mapper'

export class MarcaPrismaRepository implements CreateMarcaRepository {
  constructor (private readonly prismaService: PrismaService) {}
  async create (data: CreateMarcaRepositoryDto): Promise<MarcaEntity> {
    const marcaModel = await this.prismaService.marca.create({ data })
    return MarcaModelMapper(marcaModel)
  }
}
