import { type MarcaEntity } from '@/domain/entities/module-estoque/marca.entity'

export interface UpdateMarcaRepository {
  update(data: MarcaEntity, id: number): Promise<void>
}
