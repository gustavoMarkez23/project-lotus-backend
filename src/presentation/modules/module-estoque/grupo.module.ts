import { type UnitOfWork } from '@/application/protocols/common/unit-of-work'
import { type SearchGrupoRepository } from '@/application/protocols/grupo'
import { type CreateGrupoRepository } from '@/application/protocols/grupo/create-grupo-repository'
import { type GetGrupoRepository } from '@/application/protocols/grupo/get-grupo-repository'
import { type UpdateGrupoRepository } from '@/application/protocols/grupo/update-grupo-repository'
import { ActivateGrupoUsecase } from '@/application/usecases/module-estoque/grupo/activate-grupo-usecase'
import { CreateGrupoUsecase } from '@/application/usecases/module-estoque/grupo/create-grupo-usecase'
import { DeactivateGrupoUsecase } from '@/application/usecases/module-estoque/grupo/deactivate-grupo-usecase'
import { GetGrupoUsecase } from '@/application/usecases/module-estoque/grupo/get-grupo-usecase'
import { SearchGrupoUsecase } from '@/application/usecases/module-estoque/grupo/search-grupo-usecase'
import { UpdateGrupoUsecase } from '@/application/usecases/module-estoque/grupo/update-grupo-usecase'
import { PrismaUnitOfWork } from '@/infra/database/prisma/prisma-unit-of-work'
import { PrismaService } from '@/infra/database/prisma/prisma.service'
import { GrupoPrismaRepository } from '@/infra/database/repositories/grupo/grupo-prisma-repository'
import { GrupoController } from '@/presentation/controllers/grupo.controller'
import { Module } from '@nestjs/common'

@Module({
  controllers: [GrupoController],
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
      provide: 'CreateGrupoRepository',
      useFactory: (unitOfWork: UnitOfWork, prismaService: PrismaService) => new GrupoPrismaRepository(unitOfWork, prismaService),
      inject: ['UnitOfWork', 'PrismaService']
    },
    {
      provide: 'GetGrupoRepository',
      useFactory: (unitOfWork: UnitOfWork, prismaService: PrismaService) => new GrupoPrismaRepository(unitOfWork, prismaService),
      inject: ['UnitOfWork', 'PrismaService']
    },
    {
      provide: 'UpdateGrupoRepository',
      useFactory: (unitOfWork: UnitOfWork, prismaService: PrismaService) => new GrupoPrismaRepository(unitOfWork, prismaService),
      inject: ['UnitOfWork', 'PrismaService']
    },
    {
      provide: 'SearchGrupoRepository',
      useFactory: (unitOfWork: UnitOfWork, prismaService: PrismaService) => new GrupoPrismaRepository(unitOfWork, prismaService),
      inject: ['UnitOfWork', 'PrismaService']
    },
    {
      provide: 'CreateGrupoUsecase',
      useFactory: (repository: CreateGrupoRepository) => new CreateGrupoUsecase(repository),
      inject: ['CreateGrupoRepository']
    },
    {
      provide: 'GetGrupoUsecase',
      useFactory: (getGrupoRepository: GetGrupoRepository) => new GetGrupoUsecase(getGrupoRepository),
      inject: ['GetGrupoRepository']
    },
    {
      provide: 'UpdateGrupoUsecase',
      useFactory: (getGrupoRepository: GetGrupoRepository, updateGrupoRepository: UpdateGrupoRepository) => new UpdateGrupoUsecase(getGrupoRepository, updateGrupoRepository),
      inject: ['GetGrupoRepository', 'UpdateGrupoRepository']
    },
    {
      provide: 'ActivateGrupoUsecase',
      useFactory: (getGrupoRepository: GetGrupoRepository, updateGrupoRepository: UpdateGrupoRepository) => new ActivateGrupoUsecase(getGrupoRepository, updateGrupoRepository),
      inject: ['GetGrupoRepository', 'UpdateGrupoRepository']
    },
    {
      provide: 'DeactivateGrupoUsecase',
      useFactory: (getGrupoRepository: GetGrupoRepository, updateGrupoRepository: UpdateGrupoRepository) => new DeactivateGrupoUsecase(getGrupoRepository, updateGrupoRepository),
      inject: ['GetGrupoRepository', 'UpdateGrupoRepository']
    },
    {
      provide: 'SearchGrupoUsecase',
      useFactory: (searchGrupoRepository: SearchGrupoRepository) => new SearchGrupoUsecase(searchGrupoRepository),
      inject: ['SearchGrupoRepository']
    }
  ]
})
export class GrupoModule {}
