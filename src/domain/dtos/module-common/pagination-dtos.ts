import { type Entity } from '@/domain/entities/module-common/entity'
import { type OutputSearchParams } from '@/domain/protocols/module-common/shared-dtos'

export abstract class SearchResult<E extends Entity> {
  readonly items: E[]
  readonly total: number
  readonly currentPage: number
  readonly perPage: number
  readonly lastPage: number
  readonly sort: string | null
  readonly sortDir: string | null
  constructor (props: OutputSearchParams<E>) {
    this.items = props.items
    this.total = props.total
    this.currentPage = props.currentPage
    this.perPage = props.perPage
    this.lastPage = Math.ceil(this.total / this.perPage)
    this.sort = props.sort ?? null
    this.sortDir = props.sortDir ?? null
  }

  toJSON (forceEntity = false): object {
    return {
      items: forceEntity ? this.items.map((item) => item.toJSON()) : this.items,
      total: this.total,
      currentPage: this.currentPage,
      perPage: this.perPage,
      lastPage: this.lastPage,
      sort: this.sort,
      sortDir: this.sortDir
    }
  }
}

export type PaginationOutput<Item = any> = {
  items: Item[]
  total: number
  currentPage: number
  lastPage: number
  perPage: number
}

export const PaginationOutputMapper = <Item = any>(items: Item[], result: SearchResult<Entity>): PaginationOutput<Item> => {
  const { total, currentPage, lastPage, perPage } = result
  return {
    items, total, currentPage, lastPage, perPage
  }
}
