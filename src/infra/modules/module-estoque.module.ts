import { Module } from '@nestjs/common'
import { MarcaModule } from '@/infra/modules/module-estoque/marca.module'
import { GrupoModule } from '@/infra/modules/module-estoque/grupo.module'
import { UnidadeMedidaModule } from '@/infra/modules/module-estoque/unidade-medida.module'

@Module({
  imports: [MarcaModule, GrupoModule, UnidadeMedidaModule],
  exports: [MarcaModule, GrupoModule, UnidadeMedidaModule]
})
export class ModuleEstoque {}
