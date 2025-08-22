import { type UnitOfWork } from '@/application/protocols/common/unit-of-work'
import { type CreateLocalEstoqueRepository } from '@/application/protocols/local-estoque/create-local-estoque-repository'
import { CreateLocalEstoqueUsecase } from '@/application/usecases/module-estoque/local-estoque/create-local-estoque-usecase'
import { PrismaUnitOfWork } from '@/infra/database/prisma/prisma-unit-of-work'
import { PrismaService } from '@/infra/database/prisma/prisma.service'
import { LocalEstoquePrismaRepository } from '@/infra/database/repositories/local-estoque/local-estoque-prisma-repository'
import { LocalEstoqueController } from '@/presentation/controllers/local-estoque.controller'
import { Module } from '@nestjs/common'

@Module({
  controllers: [LocalEstoqueController],
  providers: [
    {
      provide: 'PrismaService',
      useClass: PrismaService
    },
    {
      provide: 'UnitOfWork',
      useFactory: (prismaService: PrismaService) => new PrismaUnitOfWork(prismaService),
      inject: ['PrismaService']
    },
    {
      provide: 'LocalEstoquePrismaRepository',
      useFactory: (unitOfWork: UnitOfWork, prismaService: PrismaService) => new LocalEstoquePrismaRepository(unitOfWork, prismaService),
      inject: ['UnitOfWork', 'PrismaService']
    },
    { provide: 'CreateLocalEstoqueRepository', useExisting: 'LocalEstoquePrismaRepository' },
    {
      provide: 'CreateLocalEstoqueUsecase',
      useFactory: (repository: CreateLocalEstoqueRepository) => new CreateLocalEstoqueUsecase(repository),
      inject: ['CreateLocalEstoqueRepository']
    }
  ]
})
export class LocalEstoqueModule {}
