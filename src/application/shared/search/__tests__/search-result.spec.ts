import { Entity } from '@/domain/entities/module-common/entity'
import { SearchResult } from '@/application/shared/search/search-result'
import { InvalidOperationError } from '@/domain/errors/invalid-operation-error'

class StubEntity extends Entity {
  constructor (protected props: { field: string }) {
    super(props)
  }
}
class StubSearchResult extends SearchResult<StubEntity> {}
describe('SearchResult tests', () => {
  test('constructor props', () => {
    let param = {
      items: [new StubEntity({ field: 'test1' }), new StubEntity({ field: 'test2' }), new StubEntity({ field: 'test3' }), new StubEntity({ field: 'test4' })] as any,
      currentPage: 1,
      total: 4,
      perPage: 2,
      sort: null,
      sortDir: null,
      lastPage: 2
    }
    let sut = new StubSearchResult(param)
    expect(sut.toJSON()).toStrictEqual(param)

    param = { ...param, sort: 'name' as any, sortDir: 'asc' as any }
    sut = new StubSearchResult(param)
    expect(sut.toJSON()).toStrictEqual(param)

    param = { ...param, sort: 'name' as any, sortDir: 'asc' as any }
    sut = new StubSearchResult(param)
    expect(sut.toJSON(true)).toStrictEqual({ ...param, items: param.items.map(o => o.toJSON()) })

    param = { ...param, total: 54, perPage: 10 }
    sut = new StubSearchResult(param)
    expect(sut.lastPage).toBe(6)
  })
  test('Should throw if perPage is less than or equal 0', () => {
    const param = {
      items: [new StubEntity({ field: 'test1' })] as any,
      currentPage: 1,
      total: 4,
      perPage: 0,
      sort: null,
      sortDir: null,
      lastPage: 2
    }
    expect(() => new StubSearchResult(param)).toThrow(new InvalidOperationError('perPage must be greater than 0'))
  })
})
