import { type CreateMarcaRepositoryDto } from '@/domain/dtos/module-estoque/marca-dtos'
import { type MarcaEntity } from '@/domain/entities/module-estoque/marca.entity'

export interface CreateMarcaRepository {
  create(data: CreateMarcaRepositoryDto): Promise<MarcaEntity>
}
