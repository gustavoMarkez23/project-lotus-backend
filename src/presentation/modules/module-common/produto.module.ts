import { type UnitOfWork } from '@/application/protocols/common/unit-of-work'
import { type GetGrupoRepository } from '@/application/protocols/grupo/get-grupo-repository'
import { type GetMarcaRepository } from '@/application/protocols/marca/get-marca-repository'
import { type GetProdutoRepository, type SearchProdutoRepository, type UpdateProdutoRepository } from '@/application/protocols/produto'
import { type CreateProdutoRepository } from '@/application/protocols/produto/create-produto-repository'
import { type GetUnidadeMedidaRepository } from '@/application/protocols/unidade-medida/get-unidade-medida-repository'
import { ActivateProdutoUsecase } from '@/application/usecases/module-common/produto/activate-produto-usecase'
import { CreateProdutoUsecase } from '@/application/usecases/module-common/produto/create-produto-usecase'
import { DeactivateProdutoUsecase } from '@/application/usecases/module-common/produto/deactivate-produto-usecase'
import { GetProdutoUsecase } from '@/application/usecases/module-common/produto/get-produto-usecase'
import { SearchProdutoUsecase } from '@/application/usecases/module-common/produto/search-produto-usecase'
import { UpdateProdutoUsecase } from '@/application/usecases/module-common/produto/update-produto-usecase'
import { PrismaUnitOfWork } from '@/infra/database/prisma/prisma-unit-of-work'
import { PrismaService } from '@/infra/database/prisma/prisma.service'
import { GrupoPrismaRepository } from '@/infra/database/repositories/grupo/grupo-prisma-repository'
import { MarcaPrismaRepository } from '@/infra/database/repositories/marca/marca-prisma-repository'
import { ProdutoPrismaRepository } from '@/infra/database/repositories/produtos/produto-prisma-repository'
import { UnidadeMedidaPrismaRepository } from '@/infra/database/repositories/unidade-medida/unidade-medida-prisma-repository'
import { ProdutoController } from '@/presentation/controllers/produto-controller'
import { Module } from '@nestjs/common'

@Module({
  controllers: [ProdutoController],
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
      provide: 'CreateProdutoRepository',
      useFactory: (unitOfWork: UnitOfWork, prismaService: PrismaService) => new ProdutoPrismaRepository(unitOfWork, prismaService),
      inject: ['UnitOfWork', 'PrismaService']
    },
    {
      provide: 'GetProdutoRepository',
      useFactory: (unitOfWork: UnitOfWork, prismaService: PrismaService) => new ProdutoPrismaRepository(unitOfWork, prismaService),
      inject: ['UnitOfWork', 'PrismaService']
    },
    {
      provide: 'UpdateProdutoRepository',
      useFactory: (unitOfWork: UnitOfWork, prismaService: PrismaService) => new ProdutoPrismaRepository(unitOfWork, prismaService),
      inject: ['UnitOfWork', 'PrismaService']
    },
    {
      provide: 'SearchProdutoRepository',
      useFactory: (unitOfWork: UnitOfWork, prismaService: PrismaService) => new ProdutoPrismaRepository(unitOfWork, prismaService),
      inject: ['UnitOfWork', 'PrismaService']
    },
    {
      provide: 'GetGrupoRepository',
      useFactory: (unitOfWork: UnitOfWork, prismaService: PrismaService) => new GrupoPrismaRepository(unitOfWork, prismaService),
      inject: ['UnitOfWork', 'PrismaService']
    },
    {
      provide: 'GetMarcaRepository',
      useFactory: (unitOfWork: UnitOfWork, prismaService: PrismaService) => new MarcaPrismaRepository(unitOfWork, prismaService),
      inject: ['UnitOfWork', 'PrismaService']
    },
    {
      provide: 'GetUnidadeMedidaRepository',
      useFactory: (unitOfWork: UnitOfWork, prismaService: PrismaService) => new UnidadeMedidaPrismaRepository(unitOfWork, prismaService),
      inject: ['UnitOfWork', 'PrismaService']
    },
    {
      provide: 'CreateProdutoUsecase',
      useFactory: (
        getProdutoRepository: GetProdutoRepository,
        getGrupoRepository: GetGrupoRepository,
        getMarcaRepository: GetMarcaRepository,
        getUnidadeMedidaRepository: GetUnidadeMedidaRepository,
        createProdutorepository: CreateProdutoRepository
      ) => new CreateProdutoUsecase(
        getProdutoRepository,
        getGrupoRepository,
        getMarcaRepository,
        getUnidadeMedidaRepository,
        createProdutorepository
      ),
      inject: ['GetProdutoRepository', 'GetGrupoRepository', 'GetMarcaRepository', 'GetUnidadeMedidaRepository', 'CreateProdutoRepository']
    },
    {
      provide: 'GetProdutoUsecase',
      useFactory: (getProdutoRepository: GetProdutoRepository) => new GetProdutoUsecase(getProdutoRepository),
      inject: ['GetProdutoRepository']
    },
    {
      provide: 'UpdateProdutoUsecase',
      useFactory: (
        getProdutoRepository: GetProdutoRepository,
        getGrupoRepository: GetGrupoRepository,
        getMarcaRepository: GetMarcaRepository,
        getUnidadeMedidaRepository: GetUnidadeMedidaRepository,
        updateProdutoRepository: UpdateProdutoRepository
      ) => new UpdateProdutoUsecase(
        getProdutoRepository, getGrupoRepository, getMarcaRepository, getUnidadeMedidaRepository, updateProdutoRepository
      ),
      inject: ['GetProdutoRepository', 'GetGrupoRepository', 'GetMarcaRepository', 'GetUnidadeMedidaRepository', 'UpdateProdutoRepository']
    },
    {
      provide: 'ActivateProdutoUsecase',
      useFactory: (
        getProdutoRepository: GetProdutoRepository,
        updateProdutoRepository: UpdateProdutoRepository
      ) => new ActivateProdutoUsecase(getProdutoRepository, updateProdutoRepository),
      inject: ['GetProdutoRepository', 'UpdateProdutoRepository']
    },
    {
      provide: 'DeactivateProdutoUsecase',
      useFactory: (
        getProdutoRepository: GetProdutoRepository,
        updateProdutoRepository: UpdateProdutoRepository
      ) => new DeactivateProdutoUsecase(getProdutoRepository, updateProdutoRepository),
      inject: ['GetProdutoRepository', 'UpdateProdutoRepository']
    },
    {
      provide: 'SearchProdutoUsecase',
      useFactory: (searchProdutoRepository: SearchProdutoRepository) => new SearchProdutoUsecase(searchProdutoRepository),
      inject: ['SearchProdutoRepository']
    }
  ]
})
export class ProdutoModule {}
