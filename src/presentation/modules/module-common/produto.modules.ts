import { type GetGrupoRepository } from '@/application/protocols/grupo/get-grupo-repository'
import { type GetMarcaRepository } from '@/application/protocols/marca/get-marca-repository'
import { type CreateProdutoRepository } from '@/application/protocols/produto/create-produto-repository'
import { type GetUnidadeMedidaRepository } from '@/application/protocols/unidade-medida/get-unidade-medida-repository'
import { CreateProdutoUsecase } from '@/application/usecases/module-common/produto/create-produto-usecase'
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
      provide: 'CreateProdutoRepository',
      useFactory: (prismaService: PrismaService) => new ProdutoPrismaRepository(prismaService),
      inject: ['PrismaService']
    },
    {
      provide: 'GetGrupoRepository',
      useFactory: (prismaService: PrismaService) => new GrupoPrismaRepository(prismaService),
      inject: ['PrismaService']
    },
    {
      provide: 'GetMarcaRepository',
      useFactory: (prismaService: PrismaService) => new MarcaPrismaRepository(prismaService),
      inject: ['PrismaService']
    },
    {
      provide: 'GetUnidadeMedidaRepository',
      useFactory: (prismaService: PrismaService) => new UnidadeMedidaPrismaRepository(prismaService),
      inject: ['PrismaService']
    },
    {
      provide: 'CreateProdutoUsecase',
      useFactory: (
        getGrupoRepository: GetGrupoRepository,
        getMarcaRepository: GetMarcaRepository,
        getUnidadeMedidaRepository: GetUnidadeMedidaRepository,
        createProdutorepository: CreateProdutoRepository
      ) => new CreateProdutoUsecase(
        getGrupoRepository,
        getMarcaRepository,
        getUnidadeMedidaRepository,
        createProdutorepository
      ),
      inject: ['GetGrupoRepository', 'GetMarcaRepository', 'GetUnidadeMedidaRepository', 'CreateProdutoRepository']
    }
  ]
})
export class ProdutoModule {}
