import { type CreateProdutoRepositoryDto } from '@/domain/dtos/module-common/produto-dtos'
import { type ProdutoEntity } from '@/domain/entities/module-common/produto.entity'
import { type CreateProdutoRepository } from '@/application/protocols/produto/create-produto-repository'
import { type PrismaService } from '@/infra/database/prisma/prisma.service'
import { ProdutoModelMapper } from '@/infra/database/repositories/produtos/produto-model-mapper'

export class ProdutoPrismaRepository implements CreateProdutoRepository {
  constructor (private readonly prismaService: PrismaService) {}
  async create (data: CreateProdutoRepositoryDto): Promise<ProdutoEntity> {
    const model = await this.prismaService.produto.create({ data })
    return ProdutoModelMapper(model)
  }
}
