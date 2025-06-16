import { Module } from '@nestjs/common'
import { MarcaModule } from '@/presentation/modules/module-estoque/marca.module'
import { GrupoModule } from '@/presentation/modules/module-estoque/grupo.module'
import { UnidadeMedidaModule } from '@/presentation/modules/module-estoque/unidade-medida.module'

@Module({
  imports: [MarcaModule, GrupoModule, UnidadeMedidaModule],
  exports: [MarcaModule, GrupoModule, UnidadeMedidaModule]
})
export class ModuleEstoque {}
