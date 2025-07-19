import { type PrismaClient } from '@prisma/client'
import { type DeepMockProxy, mockDeep, mockReset } from 'jest-mock-extended'
import prismaHelper from '@/infra/helpers/prisma-helper'
import { type UnitOfWork } from '@/application/protocols/common/unit-of-work'

jest.mock('./prisma-helper', () => ({
  __esModule: true,
  default: mockDeep<PrismaClient>()
}))

beforeEach(() => {
  mockReset(prismaMock)
  mockReset(unitOfWorkMock)

  unitOfWorkMock.transaction.mockImplementation(async (callback: any) => {
    return callback(prismaMock)
  })

  unitOfWorkMock.getTransactionClient = jest.fn().mockReturnValue(prismaMock)
})

export const prismaMock = prismaHelper as unknown as DeepMockProxy<PrismaClient>
export const unitOfWorkMock = mockDeep<UnitOfWork>()
