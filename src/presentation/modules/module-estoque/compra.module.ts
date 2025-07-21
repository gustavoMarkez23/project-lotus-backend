import { type CreateCompraRepository } from '@/application/protocols/compra/create-compra-repository'
import { type GetNaturezaOperacaoRepository } from '@/application/protocols/natureza-operacao'
import { type GetManyProdutoRepository } from '@/application/protocols/produto'
import { CreateCompraUsecase } from '@/application/usecases/module-estoque/compra/create-compra-usecase'
import { Module } from '@nestjs/common'

@Module({
  controllers: [],
  providers: [
    {
      provide: 'CreateCompraUsecase',
      useFactory: (
        getNaturezaOperacaoRepository: GetNaturezaOperacaoRepository,
        getManyProdutoRepository: GetManyProdutoRepository,
        createCompraRepository: CreateCompraRepository
      ) => new CreateCompraUsecase(getNaturezaOperacaoRepository, getManyProdutoRepository, createCompraRepository),
      inject: ['GetNaturezaOperacaoRepository', 'GetManyProdutoRepository', 'CreateCompraRepository']
    }
  ]
})
export class CompraModule {}
