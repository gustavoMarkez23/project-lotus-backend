import { type CreateGrupoRepository } from '@/application/protocols/grupo/create-grupo-repository'
import { CreateGrupoUsecase } from '@/application/usecases/module-estoque/grupo/create-grupo-usecase'
import { PrismaService } from '@/infra/database/prisma/prisma.service'
import { GrupoPrismaRepository } from '@/infra/database/repositories/grupo/grupo-prisma-repository'
import { GrupoController } from '@/presentation/controllers/module-estoque/grupo.controller'
import { Module } from '@nestjs/common'

@Module({
  controllers: [GrupoController],
  providers: [
    {
      provide: 'PrismaService',
      useClass: PrismaService
    },
    {
      provide: 'CreateGrupoRepository',
      useFactory: (prismaService: PrismaService) => new GrupoPrismaRepository(prismaService),
      inject: ['PrismaService']
    },
    {
      provide: 'CreateGrupoUsecase',
      useFactory: (repository: CreateGrupoRepository) => new CreateGrupoUsecase(repository),
      inject: ['CreateGrupoRepository']
    }
  ]
})
export class GrupoModule {}
