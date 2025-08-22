import { CreateLancamentoEstoqueHandler } from '@/application/handlers/create-lancamento-estoque.handler'
import { ValidadeCompraItemHandler } from '@/application/handlers/validade-compra-item.handler'
import { type UnitOfWork } from '@/application/protocols/common/unit-of-work'
import { type AddNewItemsCompraRepository } from '@/application/protocols/compra/add-new-items-compra-repository'
import { type CreateCompraRepository } from '@/application/protocols/compra/create-compra-repository'
import { type GetCompraRepository } from '@/application/protocols/compra/get-compra-repository'
import { type UpdateCompraRepository } from '@/application/protocols/compra/update-compra-repository'
import { type GetEstoqueByProdutoAndLocalEstoqueRepository } from '@/application/protocols/estoque/get-estoque-by-produto-and-localestoque-repository'
import { type SaveEstoqueRepository } from '@/application/protocols/estoque/save-estoque-repository'
import { type CreateLancamentoEstoqueRepository } from '@/application/protocols/lancamento-estoque/create-lancamento-estoque-repository'
import { type GetLocalEstoqueRepository } from '@/application/protocols/local-estoque/get-local-estoque-repository'
import { type GetNaturezaOperacaoRepository } from '@/application/protocols/natureza-operacao'
import { type GetManyProdutoRepository } from '@/application/protocols/produto'
import { AddItemCompraUsecase } from '@/application/usecases/module-estoque/compra/add-item-compra-usecase'
import { CancelCompraUsecase } from '@/application/usecases/module-estoque/compra/cancel-compra-usecase'
import { CreateCompraUsecase } from '@/application/usecases/module-estoque/compra/create-compra-usecase'
import { FinishCompraUsecase } from '@/application/usecases/module-estoque/compra/finish-compra-usecase'
import { GetCompraUsecase } from '@/application/usecases/module-estoque/compra/get-compra-usecase'
import { RemoveItemCompraUsecase } from '@/application/usecases/module-estoque/compra/remove-item-compra-usecase'
import { UpdateCompraUsecase } from '@/application/usecases/module-estoque/compra/update-compra-usecase'
import { UpdateItemCompraUsecase } from '@/application/usecases/module-estoque/compra/update-item-compra-usecase'
import { type ValidateCompraItem } from '@/domain/protocols/module-estoque/compra/validate-compra-item'
import { type CreateLancamentoEstoqueEvent } from '@/domain/protocols/module-estoque/lancamento-estoque/create-lancamento-estoque.event'
import { PrismaUnitOfWork } from '@/infra/database/prisma/prisma-unit-of-work'
import { PrismaService } from '@/infra/database/prisma/prisma.service'
import { CompraPrismaRepository } from '@/infra/database/repositories/compra/compra-prisma-repository'
import { EstoquePrismaRepository } from '@/infra/database/repositories/estoque/estoque-prisma-repository'
import { LancamentoEstoquePrismaRepository } from '@/infra/database/repositories/lancamento-estoque/lancamento-estoque-prisma-repository'
import { LocalEstoquePrismaRepository } from '@/infra/database/repositories/local-estoque/local-estoque-prisma-repository'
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
      provide: 'CompraPrismaRepository',
      useFactory: (unitOfWork: UnitOfWork, prismaService: PrismaService) => new CompraPrismaRepository(unitOfWork, prismaService),
      inject: ['UnitOfWork', 'PrismaService']
    },
    { provide: 'GetCompraRepository', useExisting: 'CompraPrismaRepository' },
    { provide: 'UpdateCompraRepository', useExisting: 'CompraPrismaRepository' },
    { provide: 'CreateCompraRepository', useExisting: 'CompraPrismaRepository' },
    { provide: 'AddNewItemsCompraRepository', useExisting: 'CompraPrismaRepository' },
    {
      provide: 'EstoquePrismaRepository',
      useFactory: (unitOfWork: UnitOfWork, prismaService: PrismaService) => new EstoquePrismaRepository(unitOfWork, prismaService),
      inject: ['UnitOfWork', 'PrismaService']
    },
    { provide: 'GetEstoqueByProdutoAndLocalEstoqueRepository', useExisting: 'EstoquePrismaRepository' },
    { provide: 'SaveEstoqueRepository', useExisting: 'EstoquePrismaRepository' },
    {
      provide: 'CreateLancamentoEstoqueRepository',
      useFactory: (unitOfWork: UnitOfWork, prismaService: PrismaService) => new LancamentoEstoquePrismaRepository(unitOfWork, prismaService),
      inject: ['UnitOfWork', 'PrismaService']
    },
    {
      provide: 'GetLocalEstoqueRepository',
      useFactory: (unitOfWork: UnitOfWork, prismaService: PrismaService) => new LocalEstoquePrismaRepository(unitOfWork, prismaService),
      inject: ['UnitOfWork', 'PrismaService']
    },
    {
      provide: 'ValidateCompraItem',
      useFactory: (getManyProdutoRepository: GetManyProdutoRepository) => new ValidadeCompraItemHandler(getManyProdutoRepository),
      inject: ['GetManyProdutoRepository']
    },
    {
      provide: 'CreateLancamentoEstoque',
      useFactory: (createLancamentoEstoqueRepository: CreateLancamentoEstoqueRepository) => new CreateLancamentoEstoqueHandler(createLancamentoEstoqueRepository),
      inject: ['CreateLancamentoEstoqueRepository']
    },
    {
      provide: 'CreateCompraUsecase',
      useFactory: (
        getNaturezaOperacaoRepository: GetNaturezaOperacaoRepository,
        validadeCompraItemHandler: ValidateCompraItem,
        createCompraRepository: CreateCompraRepository
      ) => new CreateCompraUsecase(getNaturezaOperacaoRepository, validadeCompraItemHandler, createCompraRepository),
      inject: ['GetNaturezaOperacaoRepository', 'ValidateCompraItem', 'CreateCompraRepository']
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
    },
    {
      provide: 'UpdateCompraUsecase',
      useFactory: (
        getCompraRepository: GetCompraRepository,
        updateCompraRepository: UpdateCompraRepository
      ) => new UpdateCompraUsecase(getCompraRepository, updateCompraRepository),
      inject: ['GetCompraRepository', 'UpdateCompraRepository']
    },
    {
      provide: 'AddItemCompraUsecase',
      useFactory: (
        getCompraRepository: GetCompraRepository,
        validadeCompraItemHandler: ValidateCompraItem,
        addNewItemsCompraRepository: AddNewItemsCompraRepository
      ) => new AddItemCompraUsecase(getCompraRepository, validadeCompraItemHandler, addNewItemsCompraRepository),
      inject: ['GetCompraRepository', 'ValidateCompraItem', 'AddNewItemsCompraRepository']
    },
    {
      provide: 'UpdateItemCompraUsecase',
      useFactory: (getCompraRepository: GetCompraRepository, updateCompraRepository: UpdateCompraRepository) =>
        new UpdateItemCompraUsecase(getCompraRepository, updateCompraRepository),
      inject: ['GetCompraRepository', 'UpdateCompraRepository']
    },
    {
      provide: 'RemoveItemCompraUsecase',
      useFactory: (getCompraRepository: GetCompraRepository, updateCompraRepository: UpdateCompraRepository) =>
        new RemoveItemCompraUsecase(getCompraRepository, updateCompraRepository),
      inject: ['GetCompraRepository', 'UpdateCompraRepository']
    },
    {
      provide: 'FinishCompraUsecase',
      useFactory: (
        unitOfWork: UnitOfWork,
        getCompraRepository: GetCompraRepository,
        getLocalEstoqueRepository: GetLocalEstoqueRepository,
        getByProdutoAndLocalEstoqueRepository: GetEstoqueByProdutoAndLocalEstoqueRepository,
        saveEstoqueRepository: SaveEstoqueRepository,
        createLancamentoEstoqueHandler: CreateLancamentoEstoqueEvent,
        updateCompraRepository: UpdateCompraRepository
      ) =>
        new FinishCompraUsecase(
          unitOfWork,
          getCompraRepository,
          getLocalEstoqueRepository,
          getByProdutoAndLocalEstoqueRepository,
          saveEstoqueRepository,
          createLancamentoEstoqueHandler,
          updateCompraRepository
        ),
      inject: [
        'UnitOfWork',
        'GetCompraRepository',
        'GetLocalEstoqueRepository',
        'GetEstoqueByProdutoAndLocalEstoqueRepository',
        'SaveEstoqueRepository',
        'CreateLancamentoEstoque',
        'UpdateCompraRepository'
      ]
    }
  ]
})
export class CompraModule {}
