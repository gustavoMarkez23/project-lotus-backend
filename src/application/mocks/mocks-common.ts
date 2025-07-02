import { type UnitOfWork } from '@/application/protocols/common/unit-of-work'

export const mockUnitOfWork = (): UnitOfWork => {
  class UnitOfWorkStub implements UnitOfWork {
    async transaction<T>(fn: () => Promise<T>): Promise<T> {
      return await fn()
    }

    getTransactionClient (): unknown {
      return undefined
    }
  }
  return new UnitOfWorkStub()
}
