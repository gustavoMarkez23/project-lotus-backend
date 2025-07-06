import { Transform } from 'class-transformer'

export type PaginationPresenterProps = {
  currentPage: number
  perPage: number
  lastPage: number
  total: number
}
export class PaginationPresenter {
  @Transform(({ value }) => parseInt(value))
  readonly currentPage: number

  @Transform(({ value }) => parseInt(value))
  readonly perPage: number

  @Transform(({ value }) => parseInt(value))
  readonly lastPage: number

  @Transform(({ value }) => parseInt(value))
  readonly total: number

  constructor (props: PaginationPresenterProps) {
    this.currentPage = props.currentPage
    this.perPage = props.perPage
    this.lastPage = props.lastPage
    this.total = props.total
  }
}
