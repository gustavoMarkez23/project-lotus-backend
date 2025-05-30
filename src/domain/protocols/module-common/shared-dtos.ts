import { type Entity } from '@/domain/entities/module-common/entity'

export type SortDirection = 'asc' | 'desc'
export type InputSearch = {
  page?: number
  perPage?: number
  sort?: string | null
  sortDir?: SortDirection | null
  filters?: Record<string, any>
  joins?: string[]
}
export type OutputSearchParams<E extends Entity> = {
  items: E[]
  total: number
  currentPage: number
  perPage: number
  sort: string | null
  sortDir: string | null
}
