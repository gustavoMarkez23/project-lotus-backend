import { Module } from '@nestjs/common'
import { MarcaModule } from '@/infra/modules/module-estoque/marca.module'

@Module({
  imports: [MarcaModule],
  exports: [MarcaModule]
})
export class ModuleEstoque {}
