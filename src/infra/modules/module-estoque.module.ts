import { Module } from '@nestjs/common'
import { MarcaModule } from '@/infra/modules/module-estoque/marca.module'
import { GrupoModule } from '@/infra/modules/module-estoque/grupo.module'

@Module({
  imports: [MarcaModule, GrupoModule],
  exports: [MarcaModule, GrupoModule]
})
export class ModuleEstoque {}
