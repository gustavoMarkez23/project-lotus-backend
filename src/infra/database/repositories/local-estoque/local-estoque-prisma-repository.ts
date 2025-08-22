import { type CreateLocalEstoqueRepository } from '@/application/protocols/local-estoque/create-local-estoque-repository'
import { type LocalEstoqueEntity } from '@/domain/entities/module-estoque/local-estoque.entity'
import { type CreateLocalEstoqueRepositoryDto } from '@/domain/dtos/module-estoque/local-estoque-dtos'
import { LocalEstoqueModelMapper } from '@/infra/database/repositories/local-estoque/local-estoque-model-mapper'
import { type GetLocalEstoqueRepository } from '@/application/protocols/local-estoque/get-local-estoque-repository'
import { type UpdateLocalEstoqueRepository } from '@/application/protocols/local-estoque/update-local-estoque-repository'
import { PrismaBaseRepository } from '@/infra/database/repositories/common/prisma-base-repositoy'

export class LocalEstoquePrismaRepository extends PrismaBaseRepository implements CreateLocalEstoqueRepository, GetLocalEstoqueRepository, UpdateLocalEstoqueRepository {
  async create (data: CreateLocalEstoqueRepositoryDto): Promise<LocalEstoqueEntity> {
    const created = await this.context.localEstoque.create({ data })
    return LocalEstoqueModelMapper(created)
  }

  async findById (id: number): Promise<LocalEstoqueEntity | null> {
    const model = await this.context.localEstoque.findUnique({ where: { id } })
    if (model) { return LocalEstoqueModelMapper(model) }
    return null
  }

  async update (data: LocalEstoqueEntity, id: number): Promise<void> {
    await this.context.localEstoque.update({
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
