import { PrismaUnitOfWork } from '../prisma-unit-of-work'
import { type PrismaService } from '../prisma.service'

describe('PrismaUnitOfWork', () => {
  let sut: PrismaUnitOfWork
  let prismaService: jest.Mocked<PrismaService>

  beforeEach(() => {
    prismaService = {
      $transaction: jest.fn()
    } as any

    sut = new PrismaUnitOfWork(prismaService)
  })
  describe('transaction', () => {
    test('should call prismaService.$transaction with a callback', async () => {
      prismaService.$transaction.mockImplementation(async (cb: any) => {
        return cb({} as any)
      })

      const fn = jest.fn(async () => 'result')

      const result = await sut.transaction(fn)

      expect(prismaService.$transaction).toHaveBeenCalledTimes(1)
      expect(typeof prismaService.$transaction.mock.calls[0][0]).toBe('function')
      expect(fn).toHaveBeenCalledTimes(1)
      expect(result).toBe('result')
    })
    test('should run the function inside asyncLocalStorage context', async () => {
      prismaService.$transaction.mockImplementation(async (cb: any) => {
        return cb({} as any)
      })

      let clientFromContext
      const fn = jest.fn(async () => {
        clientFromContext = sut.getTransactionClient()
        return 'ok'
      })

      await sut.transaction(fn)

      expect(clientFromContext).toEqual({})
    })
  })
  describe('getTransactionClient', () => {
    test('should return undefined when no transaction is active', () => {
      expect(sut.getTransactionClient()).toBeUndefined()
    })
  })
})
