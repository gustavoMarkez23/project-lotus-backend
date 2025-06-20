import { type CreateLocalEstoqueRepository } from '@/application/protocols/local-estoque/create-local-estoque-repository'
import { CreateLocalEstoqueUsecase } from '@/application/usecases/module-estoque/local-estoque/create-local-estoque-usecase'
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
      provide: 'CreateLocalEstoqueRepository',
      useFactory: (prismaService: PrismaService) => new LocalEstoquePrismaRepository(prismaService),
      inject: ['PrismaService']
    },
    {
      provide: 'CreateLocalEstoqueUsecase',
      useFactory: (repository: CreateLocalEstoqueRepository) => new CreateLocalEstoqueUsecase(repository),
      inject: ['CreateLocalEstoqueRepository']
    }
  ]
})
export class LocalEstoqueModule {}
