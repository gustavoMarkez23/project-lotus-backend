import { Exclude, Expose } from 'class-transformer'
import { PaginationPresenter, type PaginationPresenterProps } from '@/presentation/presenters/pagination-presenter'

export abstract class CollectionPresenter<T = unknown> {
  @Exclude()
  protected readonly paginationPresenter: PaginationPresenter

  constructor (props: PaginationPresenter | PaginationPresenterProps) {
    this.paginationPresenter = props instanceof PaginationPresenter ? props : new PaginationPresenter(props)
  }

  abstract get data (): T[]
  @Expose()
  get meta (): PaginationPresenter {
    return this.paginationPresenter
  }
}
