import { type InputSearch, type SortDirection } from '@/domain/dtos/module-common/shared-dtos'

export abstract class SearchParams {
  abstract sortableFields: string[]
  abstract filterableFields: string[]
  abstract joinableFields: string[]
  protected _page!: number
  protected _perPage = 15
  protected _sort!: string | null
  protected _sortDir!: SortDirection | null
  protected _skip!: number
  protected _filters: Record<string, any> = {}
  protected _joins: string[] = []
  constructor (props: InputSearch = {}) {
    this.page = Number(props.page)
    this.perPage = props.perPage as any
    this.sort = props.sort ?? null
    this.sortDir = props.sortDir ?? null
    this.filters = props.filters ?? {}
    this.joins = props.joins ?? []
    this.setSkip()
  }

  private set page (value: number) {
    let page = +value
    if (Number.isNaN(page) || page <= 0 || parseInt(page as any) !== page) page = 1
    this._page = page
  }

  get page (): number {
    return this._page
  }

  private set perPage (value: number) {
    let perPage = value === (true as any) ? this._perPage : +value
    if (Number.isNaN(perPage) || perPage <= 0 || parseInt(perPage as any) !== perPage) perPage = 15
    this._perPage = perPage
  }

  get perPage (): number {
    return this._perPage
  }

  private set sort (value: string | null) {
    this._sort = value === null || value === undefined || value === '' ? null : `${value}`
  }

  get sort (): string | null {
    return this.getSortableFields() ? this._sort : 'createdAt'
  }

  private set sortDir (value: string | null) {
    const dir = `${value}`.toLowerCase()
    this._sortDir = (dir !== 'asc' && dir !== 'desc') ? 'desc' : dir
  }

  get sortDir (): SortDirection | null {
    return this.getSortableFields() ? this._sortDir! : 'desc'
  }

  private set filters (value: Record<string, any>) {
    this._filters = value
  }

  get filters (): Record<string, any> {
    return this.getFilterableFields(this._filters)
  }

  private set joins (value: string[]) {
    this._joins = value
  }

  get joins (): string[] {
    return this.getJoinableFields(this._joins)
  }

  private setSkip (): void {
    this._skip = (this.page - 1) * this.perPage
  }

  get skip (): number {
    return this._skip
  }

  private getSortableFields (): boolean {
    return this.sortableFields?.includes(String(this._sort)) || false
  }

  private getFilterableFields (filters: Record<string, any>): Record<string, any> {
    return Object.keys(filters)
      .filter(key => this.filterableFields?.includes(key))
      .reduce<Record<string, any>>((obj, key) => {
      const value = this._filters[key]
      if (value !== null && value !== undefined && value !== '') { obj[key] = typeof value === 'boolean' ? value : { contains: value } }

      return obj
    }, {})
  }

  private getJoinableFields (joins: string[]): string[] {
    return joins.filter(join => this.joinableFields.includes(join))
  }
}
