import { type CreateNaturezaOperacaoRepository } from '@/application/protocols/natureza-operacao/create-natureza-operacao-repository'
import { CreateNaturezaOperacaoUsecase } from '@/application/usecases/module-common/natureza-operacao/create-natureza-operacao-usecase'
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
      provide: 'CreateNaturezaOperacaoRepository',
      useFactory: (prismaService: PrismaService) => new NaturezaOperacaoPrismaRepository(prismaService),
      inject: ['PrismaService']
    },
    {
      provide: 'CreateNaturezaOperacaoUsecase',
      useFactory: (repository: CreateNaturezaOperacaoRepository) => new CreateNaturezaOperacaoUsecase(repository),
      inject: ['CreateNaturezaOperacaoRepository']
    }
  ]
})
export class NaturezaOperacaoModule {}
