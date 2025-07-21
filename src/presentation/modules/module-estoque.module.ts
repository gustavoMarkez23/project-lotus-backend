import { Module } from '@nestjs/common'
import { MarcaModule } from '@/presentation/modules/module-estoque/marca.module'
import { GrupoModule } from '@/presentation/modules/module-estoque/grupo.module'
import { UnidadeMedidaModule } from '@/presentation/modules/module-estoque/unidade-medida.module'
import { LocalEstoqueModule } from '@/presentation/modules/module-estoque/local-estoque.module'
import { CompraModule } from '@/presentation/modules/module-estoque/compra.module'

@Module({
  imports: [MarcaModule, GrupoModule, UnidadeMedidaModule, LocalEstoqueModule, CompraModule],
  exports: [MarcaModule, GrupoModule, UnidadeMedidaModule, LocalEstoqueModule, CompraModule]
})
export class ModuleEstoque {}
