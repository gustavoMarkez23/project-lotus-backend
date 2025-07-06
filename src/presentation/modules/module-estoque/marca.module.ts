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
      provide: 'CreateMarcaRepository',
      useFactory: (prismaService: PrismaService) => new MarcaPrismaRepository(prismaService),
      inject: ['PrismaService']
    },
    {
      provide: 'GetMarcaRepository',
      useFactory: (prismaService: PrismaService) => new MarcaPrismaRepository(prismaService),
      inject: ['PrismaService']
    },
    {
      provide: 'UpdateMarcaRepository',
      useFactory: (prismaService: PrismaService) => new MarcaPrismaRepository(prismaService),
      inject: ['PrismaService']
    },
    {
      provide: 'SearchMarcaRepository',
      useFactory: (prismaService: PrismaService) => new MarcaPrismaRepository(prismaService),
      inject: ['PrismaService']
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
