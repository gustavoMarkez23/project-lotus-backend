import { type PrismaService } from '@/infra/database/prisma/prisma.service'
import { type CreateLocalEstoqueRepository } from '@/application/protocols/local-estoque/create-local-estoque-repository'
import { type LocalEstoqueEntity } from '@/domain/entities/module-estoque/local-estoque.entity'
import { type CreateLocalEstoqueRepositoryDto } from '@/domain/dtos/module-estoque/local-estoque-dtos'
import { LocalEstoqueModelMapper } from '@/infra/database/repositories/local-estoque/local-estoque-model-mapper'

export class LocalEstoquePrismaRepository implements CreateLocalEstoqueRepository {
  constructor (private readonly prismaService: PrismaService) {}
  async create (data: CreateLocalEstoqueRepositoryDto): Promise<LocalEstoqueEntity> {
    const created = await this.prismaService.localEstoque.create({ data })
    return LocalEstoqueModelMapper(created)
  }
}
