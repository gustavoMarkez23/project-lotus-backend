import { Module } from '@nestjs/common'
import { ProdutoModule } from '@/presentation/modules/module-common/produto.modules'
import { NaturezaOperacaoModule } from '@/presentation/modules/module-common/natureza-operacao.module'

@Module({
  imports: [ProdutoModule, NaturezaOperacaoModule],
  exports: [ProdutoModule, NaturezaOperacaoModule]
})
export class ModuleCommon {}
