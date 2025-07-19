import { type UnitOfWork } from '@/application/protocols/common/unit-of-work'
import { type SearchNaturezaOperacaoRepository } from '@/application/protocols/natureza-operacao'
import { type CreateNaturezaOperacaoRepository } from '@/application/protocols/natureza-operacao/create-natureza-operacao-repository'
import { type GetNaturezaOperacaoRepository } from '@/application/protocols/natureza-operacao/get-natureza-operacao-repository'
import { type UpdateNaturezaOperacaoRepository } from '@/application/protocols/natureza-operacao/update-natureza-operacao-repository'
import { ActivateNaturezaOperacaoUsecase } from '@/application/usecases/module-common/natureza-operacao/activate-natureza-operacao-usecase'
import { CreateNaturezaOperacaoUsecase } from '@/application/usecases/module-common/natureza-operacao/create-natureza-operacao-usecase'
import { DeactivateNaturezaOperacaoUsecase } from '@/application/usecases/module-common/natureza-operacao/deactivate-natureza-operacao-usecase'
import { GetNaturezaOperacaoUsecase } from '@/application/usecases/module-common/natureza-operacao/get-natureza-operacao-usecase'
import { SearchNaturezaOperacaoUsecase } from '@/application/usecases/module-common/natureza-operacao/search-natureza-operacao-usecase'
import { UpdateNaturezaOperacaoUsecase } from '@/application/usecases/module-common/natureza-operacao/update-natureza-operacao-usecase'
import { PrismaUnitOfWork } from '@/infra/database/prisma/prisma-unit-of-work'
import { PrismaService } from '@/infra/database/prisma/prisma.service'
import { NaturezaOperacaoPrismaRepository } from '@/infra/database/repositories/natureza-operacao/natureza-operacao-prisma-repository'
import { NaturezaOperacaoController } from '@/presentation/controllers/natureza-operacao.controller'
import { Module } from '@nestjs/common'

@Module({
  controllers: [NaturezaOperacaoController],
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
      provide: 'CreateNaturezaOperacaoRepository',
      useFactory: (unitOfWork: UnitOfWork, prismaService: PrismaService) => new NaturezaOperacaoPrismaRepository(unitOfWork, prismaService),
      inject: ['UnitOfWork', 'PrismaService']
    },
    {
      provide: 'GetNaturezaOperacaoRepository',
      useFactory: (unitOfWork: UnitOfWork, prismaService: PrismaService) => new NaturezaOperacaoPrismaRepository(unitOfWork, prismaService),
      inject: ['UnitOfWork', 'PrismaService']
    },
    {
      provide: 'UpdateNaturezaOperacaoRepository',
      useFactory: (unitOfWork: UnitOfWork, prismaService: PrismaService) => new NaturezaOperacaoPrismaRepository(unitOfWork, prismaService),
      inject: ['UnitOfWork', 'PrismaService']
    },
    {
      provide: 'SearchNaturezaOperacaoRepository',
      useFactory: (unitOfWork: UnitOfWork, prismaService: PrismaService) => new NaturezaOperacaoPrismaRepository(unitOfWork, prismaService),
      inject: ['UnitOfWork', 'PrismaService']
    },
    {
      provide: 'CreateNaturezaOperacaoUsecase',
      useFactory: (repository: CreateNaturezaOperacaoRepository) => new CreateNaturezaOperacaoUsecase(repository),
      inject: ['CreateNaturezaOperacaoRepository']
    },
    {
      provide: 'GetNaturezaOperacaoUsecase',
      useFactory: (getNaturezaOperacaoRepository: GetNaturezaOperacaoRepository) => new GetNaturezaOperacaoUsecase(getNaturezaOperacaoRepository),
      inject: ['GetNaturezaOperacaoRepository']
    },
    {
      provide: 'UpdateNaturezaOperacaoUsecase',
      useFactory: (getNaturezaOperacaoRepository: GetNaturezaOperacaoRepository, updateNaturezaOperacaoRepository: UpdateNaturezaOperacaoRepository) => new UpdateNaturezaOperacaoUsecase(getNaturezaOperacaoRepository, updateNaturezaOperacaoRepository),
      inject: ['GetNaturezaOperacaoRepository', 'UpdateNaturezaOperacaoRepository']
    },
    {
      provide: 'ActivateNaturezaOperacaoUsecase',
      useFactory: (getNaturezaOperacaoRepository: GetNaturezaOperacaoRepository, updateNaturezaOperacaoRepository: UpdateNaturezaOperacaoRepository) => new ActivateNaturezaOperacaoUsecase(getNaturezaOperacaoRepository, updateNaturezaOperacaoRepository),
      inject: ['GetNaturezaOperacaoRepository', 'UpdateNaturezaOperacaoRepository']
    },
    {
      provide: 'DeactivateNaturezaOperacaoUsecase',
      useFactory: (getNaturezaOperacaoRepository: GetNaturezaOperacaoRepository, updateNaturezaOperacaoRepository: UpdateNaturezaOperacaoRepository) => new DeactivateNaturezaOperacaoUsecase(getNaturezaOperacaoRepository, updateNaturezaOperacaoRepository),
      inject: ['GetNaturezaOperacaoRepository', 'UpdateNaturezaOperacaoRepository']
    },
    {
      provide: 'SearchNaturezaOperacaoUsecase',
      useFactory: (searchNaturezaOperacaoRepository: SearchNaturezaOperacaoRepository) => new SearchNaturezaOperacaoUsecase(searchNaturezaOperacaoRepository),
      inject: ['SearchNaturezaOperacaoRepository']
    }
  ]
})
export class NaturezaOperacaoModule {}
