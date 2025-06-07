import { type UnidadeMedidaEntity } from '@/domain/entities/module-estoque/unidade-medida.entity'

export interface GetUnidadeMedidaRepository {
  findByCodigo(codigo: string): Promise<UnidadeMedidaEntity | null>
}
