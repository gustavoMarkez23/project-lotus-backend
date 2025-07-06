import { type UnitOfWork } from '@/application/protocols/common/unit-of-work'
import { type PrismaService } from '@/infra/database/prisma/prisma.service'
import { type Prisma, type PrismaClient } from '@prisma/client'

export abstract class PrismaBaseRepository {
  constructor (
    protected readonly unitOfWork: UnitOfWork,
    protected readonly prisma: PrismaService
  ) {}

  protected get context (): PrismaClient | Prisma.TransactionClient {
    const transactionClient = this.unitOfWork.getTransactionClient?.() as Prisma.TransactionClient | undefined
    return transactionClient ?? this.prisma
  }
}
