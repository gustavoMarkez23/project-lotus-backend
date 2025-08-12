import { type CreateCompraRepository } from '@/application/protocols/compra/create-compra-repository'
import { type CompraEntity } from '@/domain/entities/module-estoque/compra.entity'
import { CompraModelMapper } from '@/infra/database/repositories/compra/compra-model-mapper'
import { PrismaBaseRepository } from '@/infra/database/repositories/common/prisma-base-repositoy'
import { type UpdateCompraRepository } from '@/application/protocols/compra/update-compra-repository'
import { type GetCompraRepository } from '@/application/protocols/compra/get-compra-repository'
import { type AddNewItemsCompraRepository } from '@/application/protocols/compra/add-new-items-compra-repository'
import { type CompraItemEntity } from '@/domain/entities/module-estoque/compra-item.entity'

export class CompraPrismaRepository extends PrismaBaseRepository implements CreateCompraRepository, UpdateCompraRepository, GetCompraRepository, AddNewItemsCompraRepository {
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
          updateMany: data.itens.map(item => ({
            data: {
              idProduto: item.idProduto,
              quantidade: item.quantidade,
              valorUnitario: item.valorUnitario,
              createdAt: item.createdAt,
              updatedAt: item.updatedAt,
              deletedAt: item.deletedAt
            },
            where: {
              id: Number(item.id)
            }
          }))
        }
      }
    })
  }

  async addItems (compra: CompraEntity, items: CompraItemEntity[], id: number): Promise<void> {
    await this.context.compra.update({
      where: { id },
      data: {
        updatedAt: compra.updatedAt,
        itens: {
          create: items.map(item => ({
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
      include: {
        itens: {
          where: {
            deletedAt: null
          }
        }
      }
    })
    if (compraModel) return CompraModelMapper(compraModel)
    return null
  }
}
