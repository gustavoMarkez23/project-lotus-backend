import { type CreateCompraRepository } from '@/application/protocols/compra/create-compra-repository'
import { type CompraEntity } from '@/domain/entities/module-estoque/compra.entity'
import { CompraModelMapper } from '@/infra/database/repositories/compra/compra-model-mapper'
import { PrismaBaseRepository } from '@/infra/database/repositories/common/prisma-base-repositoy'
import { type UpdateCompraRepository } from '@/application/protocols/compra/update-compra-repository'
import { type GetCompraRepository } from '@/application/protocols/compra/get-compra-repository'

export class CompraPrismaRepository extends PrismaBaseRepository implements CreateCompraRepository, UpdateCompraRepository, GetCompraRepository {
  async create (data: CompraEntity): Promise<CompraEntity> {
    const created = await this.context.compra.create({
      data: {
        idNaturezaOperacao: data.idNaturezaOperacao,
        dataCompra: data.dataCompra,
        situacao: data.situacao,
        metodoPagamento: data.metodoPagamento,
        valorDesconto: data.valorDesconto,
        valorFrete: data.valorFrete,
        valorOutrasDespesas: data.valorOutrasDespesas,
        active: data.active,
        createdAt: data.createdAt,
        updatedAt: data.updatedAt,
        itens: {
          create: data.itens.map(item => ({
            idProduto: item.idProduto,
            quantidade: item.quantidade,
            valorUnitario: item.valorUnitario,
            createdAt: item.createdAt,
            updatedAt: item.updatedAt
          }))
        }
      },
      include: {
        itens: true
      }
    })
    return CompraModelMapper(created)
  }

  async update (data: CompraEntity, id: number): Promise<void> {
    await this.context.compra.update({
      where: { id },
      data: {
        idNaturezaOperacao: data.idNaturezaOperacao,
        dataCompra: data.dataCompra,
        situacao: data.situacao,
        metodoPagamento: data.metodoPagamento,
        valorDesconto: data.valorDesconto,
        valorFrete: data.valorFrete,
        valorOutrasDespesas: data.valorOutrasDespesas,
        motivoCancelamento: data.motivoCancelamento,
        active: data.active,
        createdAt: data.createdAt,
        updatedAt: data.updatedAt,
        deletedAt: data.deletedAt,
        itens: {
          deleteMany: {},
          create: data.itens.map(item => ({
            idProduto: item.idProduto,
            quantidade: item.quantidade,
            valorUnitario: item.valorUnitario,
            createdAt: item.createdAt,
            updatedAt: item.updatedAt
          }))
        }
      }
    })
  }

  async findById (id: number): Promise<CompraEntity | null> {
    const compraModel = await this.context.compra.findUnique({
      where: { id },
      include: { itens: true }
    })
    if (compraModel) return CompraModelMapper(compraModel)
    return null
  }
}
