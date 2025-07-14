// import { type UnitOfWork } from '@/application/protocols/common/unit-of-work'
// import { type PrismaService } from '@/infra/database/prisma/prisma.service'
// import { type Prisma, type PrismaClient } from '@prisma/client'

export abstract class PrismaBaseRepository {
  // constructor (
  //   protected readonly unitOfWork: UnitOfWork,
  //   protected readonly prisma: PrismaService
  // ) {}

  // protected get context (): PrismaClient | Prisma.TransactionClient {
  //   const transactionClient = this.unitOfWork.getTransactionClient?.() as Prisma.TransactionClient | undefined
  //   return transactionClient ?? this.prisma
  // }
  protected buildPrismaWhere (filters: Record<string, any>, mapKeys: Record<string, string> = {}): Record<string, any> {
    const where: Record<string, any> = {}

    Object.entries(filters).forEach(([key, value]) => {
      const mappedKey = mapKeys[key] ?? key

      if (typeof value === 'string') { where[mappedKey] = { contains: value } } else { where[mappedKey] = value }
    })

    return where
  }
}
