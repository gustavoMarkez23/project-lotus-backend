import { type PaginationOutput } from '@/domain/dtos/module-common/pagination-dtos'
import { type OutputSearchParams } from '@/domain/dtos/module-common/shared-dtos'
import { type Entity } from '@/domain/entities/module-common/entity'
import { InvalidOperationError } from '@/domain/errors/invalid-operation-error'

export abstract class SearchResult<E extends Entity> {
  readonly items: E[]
  readonly total: number
  readonly currentPage: number
  private _perPage!: number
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

  private set perPage (value: number) {
    if (value <= 0) throw new InvalidOperationError('perPage must be greater than 0')
    this._perPage = value
  }

  get perPage (): number {
    return this._perPage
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

export const PaginationOutputMapper = <Item = any>(items: Item[], result: SearchResult<Entity>): PaginationOutput<Item> => {
  const { total, currentPage, lastPage, perPage } = result
  return {
    items, total, currentPage, lastPage, perPage
  }
}
