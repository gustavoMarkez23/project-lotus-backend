import { Module } from '@nestjs/common'
import { ProdutoModule } from '@/presentation/modules/module-common/produto.modules'

@Module({
  imports: [ProdutoModule],
  exports: [ProdutoModule]
})
export class ModuleCommon {}
