import { type MarcaEntity } from '@/domain/entities/module-estoque/marca.entity'

export interface GetMarcaRepository {
  findById(id: number): Promise<MarcaEntity | null>
}
