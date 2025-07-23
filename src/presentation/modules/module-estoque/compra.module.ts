import { type UnitOfWork } from '@/application/protocols/common/unit-of-work'
import { type CreateCompraRepository } from '@/application/protocols/compra/create-compra-repository'
import { type GetCompraRepository } from '@/application/protocols/compra/get-compra-repository'
import { type UpdateCompraRepository } from '@/application/protocols/compra/update-compra-repository'
import { type GetNaturezaOperacaoRepository } from '@/application/protocols/natureza-operacao'
import { type GetManyProdutoRepository } from '@/application/protocols/produto'
import { CancelCompraUsecase } from '@/application/usecases/module-estoque/compra/cancel-compra-usecase'
import { CreateCompraUsecase } from '@/application/usecases/module-estoque/compra/create-compra-usecase'
import { GetCompraUsecase } from '@/application/usecases/module-estoque/compra/get-compra-usecase'
import { PrismaUnitOfWork } from '@/infra/database/prisma/prisma-unit-of-work'
import { PrismaService } from '@/infra/database/prisma/prisma.service'
import { CompraPrismaRepository } from '@/infra/database/repositories/compra/compra-prisma-repository'
import { NaturezaOperacaoPrismaRepository } from '@/infra/database/repositories/natureza-operacao/natureza-operacao-prisma-repository'
import { ProdutoPrismaRepository } from '@/infra/database/repositories/produtos/produto-prisma-repository'
import { CompraController } from '@/presentation/controllers/compra.controller'
import { Module } from '@nestjs/common'

@Module({
  controllers: [CompraController],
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
      provide: 'GetNaturezaOperacaoRepository',
      useFactory: (unitOfWork: UnitOfWork, prismaService: PrismaService) => new NaturezaOperacaoPrismaRepository(unitOfWork, prismaService),
      inject: ['UnitOfWork', 'PrismaService']
    },
    {
      provide: 'GetManyProdutoRepository',
      useFactory: (unitOfWork: UnitOfWork, prismaService: PrismaService) => new ProdutoPrismaRepository(unitOfWork, prismaService),
      inject: ['UnitOfWork', 'PrismaService']
    },
    {
      provide: 'GetCompraRepository',
      useFactory: (unitOfWork: UnitOfWork, prismaService: PrismaService) => new CompraPrismaRepository(unitOfWork, prismaService),
      inject: ['UnitOfWork', 'PrismaService']
    },
    {
      provide: 'UpdateCompraRepository',
      useFactory: (unitOfWork: UnitOfWork, prismaService: PrismaService) => new CompraPrismaRepository(unitOfWork, prismaService),
      inject: ['UnitOfWork', 'PrismaService']
    },
    {
      provide: 'CreateCompraRepository',
      useFactory: (unitOfWork: UnitOfWork, prismaService: PrismaService) => new CompraPrismaRepository(unitOfWork, prismaService),
      inject: ['UnitOfWork', 'PrismaService']
    },
    {
      provide: 'CreateCompraUsecase',
      useFactory: (
        getNaturezaOperacaoRepository: GetNaturezaOperacaoRepository,
        getManyProdutoRepository: GetManyProdutoRepository,
        createCompraRepository: CreateCompraRepository
      ) => new CreateCompraUsecase(getNaturezaOperacaoRepository, getManyProdutoRepository, createCompraRepository),
      inject: ['GetNaturezaOperacaoRepository', 'GetManyProdutoRepository', 'CreateCompraRepository']
    },
    {
      provide: 'GetCompraUsecase',
      useFactory: (getCompraRepository: GetCompraRepository) => new GetCompraUsecase(getCompraRepository),
      inject: ['GetCompraRepository']
    },
    {
      provide: 'CancelCompraUsecase',
      useFactory: (
        getCompraRepository: GetCompraRepository,
        updateCompraRepositoryStub: UpdateCompraRepository
      ) => new CancelCompraUsecase(getCompraRepository, updateCompraRepositoryStub),
      inject: ['GetCompraRepository', 'UpdateCompraRepository']
    }
  ]
})
export class CompraModule {}
