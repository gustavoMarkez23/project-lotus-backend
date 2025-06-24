import { type UnidadeMedidaEntity } from '@/domain/entities/module-estoque/unidade-medida.entity'

export interface UpdateUnidadeMedidaRepository {
  update(data: UnidadeMedidaEntity, codigo: string): Promise<void>
}
