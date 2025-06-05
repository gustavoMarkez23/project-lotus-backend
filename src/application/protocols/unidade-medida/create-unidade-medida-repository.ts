import { type CreateUnidadeMedidaRepositoryDto } from '@/domain/dtos/module-estoque/unidade-medida-dtos'
import { type UnidadeMedidaEntity } from '@/domain/entities/module-estoque/unidade-medida.entity'

export interface CreateUnidadeMedidaRepository {
  create(data: CreateUnidadeMedidaRepositoryDto): Promise<UnidadeMedidaEntity>
}
