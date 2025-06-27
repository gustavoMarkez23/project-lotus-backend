import { type PrismaService } from '@/infra/database/prisma/prisma.service'
import { type CreateLocalEstoqueRepository } from '@/application/protocols/local-estoque/create-local-estoque-repository'
import { type LocalEstoqueEntity } from '@/domain/entities/module-estoque/local-estoque.entity'
import { type CreateLocalEstoqueRepositoryDto } from '@/domain/dtos/module-estoque/local-estoque-dtos'
import { LocalEstoqueModelMapper } from '@/infra/database/repositories/local-estoque/local-estoque-model-mapper'
import { type GetLocalEstoqueRepository } from '@/application/protocols/local-estoque/get-local-estoque-repository'
import { type UpdateLocalEstoqueRepository } from '@/application/protocols/local-estoque/update-local-estoque-repository'

export class LocalEstoquePrismaRepository implements CreateLocalEstoqueRepository, GetLocalEstoqueRepository, UpdateLocalEstoqueRepository {
  constructor (private readonly prismaService: PrismaService) {}
  async create (data: CreateLocalEstoqueRepositoryDto): Promise<LocalEstoqueEntity> {
    const created = await this.prismaService.localEstoque.create({ data })
    return LocalEstoqueModelMapper(created)
  }

  async findById (id: number): Promise<LocalEstoqueEntity | null> {
    const model = await this.prismaService.localEstoque.findUnique({ where: { id } })
    if (model) { return LocalEstoqueModelMapper(model) }
    return null
  }

  async update (data: LocalEstoqueEntity, id: number): Promise<void> {
    await this.prismaService.localEstoque.update({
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
