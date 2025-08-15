import { type EstoqueEntity } from '@/domain/entities/module-estoque/estoque.entity'
import { type GetEstoqueByProdutoAndLocalEstoqueRepository } from '@/application/protocols/estoque/get-estoque-by-produto-and-localestoque-repository'
import { PrismaBaseRepository } from '@/infra/database/repositories/common/prisma-base-repositoy'
import { EstoqueModelMapper } from '@/infra/database/repositories/estoque/estoque-model-mapper'
import { type SaveEstoqueRepository } from '@/application/protocols/estoque/save-estoque-repository'

export class EstoquePrismaRepository extends PrismaBaseRepository implements GetEstoqueByProdutoAndLocalEstoqueRepository, SaveEstoqueRepository {
  async save (data: EstoqueEntity): Promise<EstoqueEntity> {
    const model = await this.context.estoque.upsert({
      where: {
        UK_Estoque_Produto_Local: {
          idProduto: data.idProduto,
          idLocalEstoque: data.idLocalEstoque
        }
      },
      update: {
        quantidade: data.quantidade
      },
      create: {
        idLocalEstoque: data.idLocalEstoque,
        idProduto: data.idProduto,
        quantidade: data.quantidade,
        updatedAt: data.updatedAt,
        deletedAt: data.deletedAt
      }
    })
    return EstoqueModelMapper(model)
  }

  async findByProdutoAndLocal (idProduto: number, idLocalEstoque: number): Promise<EstoqueEntity | null> {
    const estoqueModel = await this.context.estoque.findFirst({
      where: {
        idProduto,
        idLocalEstoque
      }
    })

    if (estoqueModel) return EstoqueModelMapper(estoqueModel)
    return null
  }
}
