import { type PrismaService } from '@/infra/database/prisma/prisma.service'
import { type CreateCompraRepository } from '@/application/protocols/compra/create-compra-repository'
import { type CompraEntity } from '@/domain/entities/module-estoque/compra.entity'
import { CompraModelMapper } from './compra-model-mapper'

export class CompraPrismaRepository implements CreateCompraRepository {
  constructor (private readonly prismaService: PrismaService) {}
  async create (data: CompraEntity): Promise<CompraEntity> {
    const created = await this.prismaService.compra.create({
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
            valorUnitario: item.valorUnitario
          }))
        }
      },
      include: {
        itens: true
      }
    })
    return CompraModelMapper(created)
  }
}
