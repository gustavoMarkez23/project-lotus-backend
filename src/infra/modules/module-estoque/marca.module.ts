import { type CreateMarcaRepository } from '@/application/protocols/marca/create-marca-repository'
import { CreateMarcaUsecase } from '@/application/usecases/module-estoque/marca/create-marca-usecase'
import { PrismaService } from '@/infra/database/prisma/prisma.service'
import { MarcaPrismaRepository } from '@/infra/database/repositories/marca/marca-prisma-repository'
import { MarcaController } from '@/presentation/controllers/module-estoque/marca.controller'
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
      provide: 'CreateMarcaUsecase',
      useFactory: (repository: CreateMarcaRepository) => new CreateMarcaUsecase(repository),
      inject: ['CreateMarcaRepository']
    }
  ]
})
export class MarcaModule {}
