import { type UnitOfWork } from '@/application/protocols/common/unit-of-work'
import { type SearchMarcaRepository } from '@/application/protocols/marca'
import { type CreateMarcaRepository } from '@/application/protocols/marca/create-marca-repository'
import { type GetMarcaRepository } from '@/application/protocols/marca/get-marca-repository'
import { type UpdateMarcaRepository } from '@/application/protocols/marca/update-marca-repository'
import { ActivateMarcaUsecase } from '@/application/usecases/module-estoque/marca/activate-marca-usecase'
import { CreateMarcaUsecase } from '@/application/usecases/module-estoque/marca/create-marca-usecase'
import { DeactivateMarcaUsecase } from '@/application/usecases/module-estoque/marca/deactivate-marca-usecase'
import { GetMarcaUsecase } from '@/application/usecases/module-estoque/marca/get-marca-usecase'
import { SearchMarcaUsecase } from '@/application/usecases/module-estoque/marca/search-marca-usecase'
import { UpdateMarcaUsecase } from '@/application/usecases/module-estoque/marca/update-marca-usecase'
import { PrismaUnitOfWork } from '@/infra/database/prisma/prisma-unit-of-work'
import { PrismaService } from '@/infra/database/prisma/prisma.service'
import { MarcaPrismaRepository } from '@/infra/database/repositories/marca/marca-prisma-repository'
import { MarcaController } from '@/presentation/controllers/marca.controller'
import { Module } from '@nestjs/common'

@Module({
  controllers: [MarcaController],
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
      provide: 'CreateMarcaRepository',
      useFactory: (unitOfWork: UnitOfWork, prismaService: PrismaService) => new MarcaPrismaRepository(unitOfWork, prismaService),
      inject: ['UnitOfWork', 'PrismaService']
    },
    {
      provide: 'GetMarcaRepository',
      useFactory: (unitOfWork: UnitOfWork, prismaService: PrismaService) => new MarcaPrismaRepository(unitOfWork, prismaService),
      inject: ['UnitOfWork', 'PrismaService']
    },
    {
      provide: 'UpdateMarcaRepository',
      useFactory: (unitOfWork: UnitOfWork, prismaService: PrismaService) => new MarcaPrismaRepository(unitOfWork, prismaService),
      inject: ['UnitOfWork', 'PrismaService']
    },
    {
      provide: 'SearchMarcaRepository',
      useFactory: (unitOfWork: UnitOfWork, prismaService: PrismaService) => new MarcaPrismaRepository(unitOfWork, prismaService),
      inject: ['UnitOfWork', 'PrismaService']
    },
    {
      provide: 'CreateMarcaUsecase',
      useFactory: (repository: CreateMarcaRepository) => new CreateMarcaUsecase(repository),
      inject: ['CreateMarcaRepository']
    },
    {
      provide: 'GetMarcaUsecase',
      useFactory: (getMarcaRepository: GetMarcaRepository) => new GetMarcaUsecase(getMarcaRepository),
      inject: ['GetMarcaRepository']
    },
    {
      provide: 'UpdateMarcaUsecase',
      useFactory: (getMarcaRepository: GetMarcaRepository, updateMarcaRepository: UpdateMarcaRepository) => new UpdateMarcaUsecase(getMarcaRepository, updateMarcaRepository),
      inject: ['GetMarcaRepository', 'UpdateMarcaRepository']
    },
    {
      provide: 'ActivateMarcaUsecase',
      useFactory: (getMarcaRepository: GetMarcaRepository, updateMarcaRepository: UpdateMarcaRepository) => new ActivateMarcaUsecase(getMarcaRepository, updateMarcaRepository),
      inject: ['GetMarcaRepository', 'UpdateMarcaRepository']
    },
    {
      provide: 'DeactivateMarcaUsecase',
      useFactory: (getMarcaRepository: GetMarcaRepository, updateMarcaRepository: UpdateMarcaRepository) => new DeactivateMarcaUsecase(getMarcaRepository, updateMarcaRepository),
      inject: ['GetMarcaRepository', 'UpdateMarcaRepository']
    },
    {
      provide: 'SearchMarcaUsecase',
      useFactory: (searchMarcaRepository: SearchMarcaRepository) => new SearchMarcaUsecase(searchMarcaRepository),
      inject: ['SearchMarcaRepository']
    }
  ]
})
export class MarcaModule {}
