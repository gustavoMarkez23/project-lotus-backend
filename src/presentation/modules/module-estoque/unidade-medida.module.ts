import { type UnitOfWork } from '@/application/protocols/common/unit-of-work'
import { type CreateUnidadeMedidaRepository, type GetUnidadeMedidaRepository, type SearchUnidadeMedidaRepository, type UpdateUnidadeMedidaRepository } from '@/application/protocols/unidade-medida'
import { ActivateUnidadeMedidaUsecase } from '@/application/usecases/module-estoque/unidade-medida/activate-unidade-medida-usecase'
import { CreateUnidadeMedidaUsecase } from '@/application/usecases/module-estoque/unidade-medida/create-unidade-medida-usecase'
import { DeactivateUnidadeMedidaUsecase } from '@/application/usecases/module-estoque/unidade-medida/deactivate-unidade-medida-usecase'
import { GetUnidadeMedidaUsecase } from '@/application/usecases/module-estoque/unidade-medida/get-unidade-medida-usecase'
import { SearchUnidadeMedidaUsecase } from '@/application/usecases/module-estoque/unidade-medida/search-unidade-medida-usecase'
import { UpdateUnidadeMedidaUsecase } from '@/application/usecases/module-estoque/unidade-medida/update-unidade-medida-usecase'
import { PrismaUnitOfWork } from '@/infra/database/prisma/prisma-unit-of-work'
import { PrismaService } from '@/infra/database/prisma/prisma.service'
import { UnidadeMedidaPrismaRepository } from '@/infra/database/repositories/unidade-medida/unidade-medida-prisma-repository'
import { UnidadeMedidaController } from '@/presentation/controllers/unidade-medida.controller'
import { Module } from '@nestjs/common'

@Module({
  controllers: [UnidadeMedidaController],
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
      provide: 'CreateUnidadeMedidaRepository',
      useFactory: (unitOfWork: UnitOfWork, prismaService: PrismaService) => new UnidadeMedidaPrismaRepository(unitOfWork, prismaService),
      inject: ['UnitOfWork', 'PrismaService']
    },
    {
      provide: 'GetUnidadeMedidaRepository',
      useFactory: (unitOfWork: UnitOfWork, prismaService: PrismaService) => new UnidadeMedidaPrismaRepository(unitOfWork, prismaService),
      inject: ['UnitOfWork', 'PrismaService']
    },
    {
      provide: 'UpdateUnidadeMedidaRepository',
      useFactory: (unitOfWork: UnitOfWork, prismaService: PrismaService) => new UnidadeMedidaPrismaRepository(unitOfWork, prismaService),
      inject: ['UnitOfWork', 'PrismaService']
    },
    {
      provide: 'SearchUnidadeMedidaRepository',
      useFactory: (unitOfWork: UnitOfWork, prismaService: PrismaService) => new UnidadeMedidaPrismaRepository(unitOfWork, prismaService),
      inject: ['UnitOfWork', 'PrismaService']
    },
    {
      provide: 'CreateUnidadeMedidaUsecase',
      useFactory: (
        getUnidadeMedidaRepository: GetUnidadeMedidaRepository,
        createUnidadeMedidaRepository: CreateUnidadeMedidaRepository
      ) => new CreateUnidadeMedidaUsecase(getUnidadeMedidaRepository, createUnidadeMedidaRepository),
      inject: ['GetUnidadeMedidaRepository', 'CreateUnidadeMedidaRepository']
    },
    {
      provide: 'GetUnidadeMedidaUsecase',
      useFactory: (getUnidadeMedidaRepository: GetUnidadeMedidaRepository) => new GetUnidadeMedidaUsecase(getUnidadeMedidaRepository),
      inject: ['GetUnidadeMedidaRepository']
    },
    {
      provide: 'UpdateUnidadeMedidaUsecase',
      useFactory: (
        getUnidadeMedidaRepository: GetUnidadeMedidaRepository,
        updateUnidadeMedidaRepository: UpdateUnidadeMedidaRepository
      ) => new UpdateUnidadeMedidaUsecase(getUnidadeMedidaRepository, updateUnidadeMedidaRepository),
      inject: ['GetUnidadeMedidaRepository', 'UpdateUnidadeMedidaRepository']
    },
    {
      provide: 'ActivateUnidadeMedidaUsecase',
      useFactory: (
        getUnidadeMedidaRepository: GetUnidadeMedidaRepository,
        updateUnidadeMedidaRepository: UpdateUnidadeMedidaRepository
      ) => new ActivateUnidadeMedidaUsecase(getUnidadeMedidaRepository, updateUnidadeMedidaRepository),
      inject: ['GetUnidadeMedidaRepository', 'UpdateUnidadeMedidaRepository']
    },
    {
      provide: 'DeactivateUnidadeMedidaUsecase',
      useFactory: (
        getUnidadeMedidaRepository: GetUnidadeMedidaRepository,
        updateUnidadeMedidaRepository: UpdateUnidadeMedidaRepository
      ) => new DeactivateUnidadeMedidaUsecase(getUnidadeMedidaRepository, updateUnidadeMedidaRepository),
      inject: ['GetUnidadeMedidaRepository', 'UpdateUnidadeMedidaRepository']
    },
    {
      provide: 'SearchUnidadeMedidaUsecase',
      useFactory: (searchUnidadeMedidaRepository: SearchUnidadeMedidaRepository) => new SearchUnidadeMedidaUsecase(searchUnidadeMedidaRepository),
      inject: ['SearchUnidadeMedidaRepository']
    }
  ]
})
export class UnidadeMedidaModule {}
