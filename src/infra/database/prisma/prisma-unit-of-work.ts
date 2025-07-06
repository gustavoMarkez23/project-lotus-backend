import { type UnitOfWork } from '@/application/protocols/common/unit-of-work'
import { Injectable } from '@nestjs/common'
import { PrismaService } from '@/infra/database/prisma/prisma.service'
import { AsyncLocalStorage } from 'async_hooks'
import { type Prisma } from '@prisma/client'

@Injectable()
export class PrismaUnitOfWork implements UnitOfWork {
  private readonly asyncLocalStorage = new AsyncLocalStorage<Prisma.TransactionClient>()
  constructor (private readonly prisma: PrismaService) {}
  async transaction<T>(fn: () => Promise<T>): Promise<T> {
    return await this.prisma.$transaction(async (transactionClient) => {
      return await this.asyncLocalStorage.run(transactionClient, fn)
    })
  }

  getTransactionClient (): unknown {
    return this.asyncLocalStorage.getStore()
  }
}
