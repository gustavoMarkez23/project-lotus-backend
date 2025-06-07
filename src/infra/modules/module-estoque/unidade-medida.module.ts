import { type CreateUnidadeMedidaRepository } from '@/application/protocols/unidade-medida/create-unidade-medida-repository'
import { CreateUnidadeMedidaUsecase } from '@/application/usecases/module-estoque/unidade-medida/create-unidade-medida-usecase'
import { PrismaService } from '@/infra/database/prisma/prisma.service'
import { UnidadeMedidaPrismaRepository } from '@/infra/database/repositories/unidade-medida/unidade-medida-prisma-repository'
import { UnidadeMedidaController } from '@/presentation/controllers/module-estoque/unidade-medida.controller'
import { Module } from '@nestjs/common'

@Module({
  controllers: [UnidadeMedidaController],
  providers: [
    {
      provide: 'PrismaService',
      useClass: PrismaService
    },
    {
      provide: 'CreateUnidadeMedidaRepository',
      useFactory: (prismaService: PrismaService) => new UnidadeMedidaPrismaRepository(prismaService),
      inject: ['PrismaService']
    },
    {
      provide: 'CreateUnidadeMedidaUsecase',
      useFactory: (repository: CreateUnidadeMedidaRepository) => new CreateUnidadeMedidaUsecase(repository),
      inject: ['CreateUnidadeMedidaRepository']
    }
  ]
})
export class UnidadeMedidaModule {}
