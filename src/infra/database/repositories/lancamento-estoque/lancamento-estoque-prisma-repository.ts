import { PrismaBaseRepository } from '@/infra/database/repositories/common/prisma-base-repositoy'
import { type CreateLancamentoEstoqueRepository } from '@/application/protocols/lancamento-estoque/create-lancamento-estoque-repository'
import { type LancamentoEstoqueEntity } from '@/domain/entities/module-estoque/lancamento-estoque.entity'
import { LancamentoEstoqueModelMapper } from '@/infra/database/repositories/lancamento-estoque/lancamento-estoque-model-mapper'

export class LancamentoEstoquePrismaRepository extends PrismaBaseRepository implements CreateLancamentoEstoqueRepository {
  async create (data: LancamentoEstoqueEntity): Promise<LancamentoEstoqueEntity> {
    const model = await this.context.lancamentoEstoque.create({
      data: {
        idLocalEstoque: data.idLocalEstoque,
        idProduto: data.idProduto,
        tipo: data.tipo,
        origem: data.origem,
        idReferencia: data.idReferencia,
        quantidade: data.quantidade,
        data: data.data,
        observacao: data.observacao
      }
    })
    return LancamentoEstoqueModelMapper(model)
  }
}
