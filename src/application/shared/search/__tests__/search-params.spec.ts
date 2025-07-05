import { SearchParams } from '@/application/shared/search/search-params'

class StubSearchParams extends SearchParams {
  sortableFields: string[] = ['field', 'createdAt']
  filterableFields: string[] = ['field']
  joinableFields: string[] = []
}
describe('SearchableUsecase', () => {
  test('page prop', () => {
    const sut = new StubSearchParams()
    expect(sut.page).toBe(1)
    const params = [
      { page: null, expected: 1 },
      { page: undefined, expected: 1 },
      { page: '', expected: 1 },
      { page: 'any', expected: 1 },
      { page: 0, expected: 1 },
      { page: -0, expected: 1 },
      { page: 5.5, expected: 1 },
      { page: true, expected: 1 },
      { page: false, expected: 1 },
      { page: {}, expected: 1 },
      { page: 1, expected: 1 },
      { page: 2, expected: 2 },
      { page: 5, expected: 5 }
    ]
    params.forEach((o) => { expect(new StubSearchParams({ page: o.page as any }).page).toBe(o.expected) })
  })
  test('perPage prop', () => {
    const sut = new StubSearchParams()
    expect(sut.perPage).toBe(15)
    const params = [
      { perPage: null, expected: 15 },
      { perPage: undefined, expected: 15 },
      { perPage: '', expected: 15 },
      { perPage: 'any', expected: 15 },
      { perPage: 0, expected: 15 },
      { perPage: -1, expected: 15 },
      { perPage: 5.5, expected: 15 },
      { perPage: true, expected: 15 },
      { perPage: false, expected: 15 },
      { perPage: {}, expected: 15 },
      { perPage: 1, expected: 1 },
      { perPage: 2, expected: 2 },
      { perPage: 23, expected: 23 }
    ]
    params.forEach((o) => {
      expect(new StubSearchParams({ perPage: o.perPage as any }).perPage).toBe(o.expected)
    })
  })
  test('sort prop', () => {
    const sut = new StubSearchParams()
    expect(sut.sort).toBe('createdAt')

    let params = [
      { sort: null, expected: 'createdAt' },
      { sort: undefined, expected: 'createdAt' },
      { sort: '', expected: 'createdAt' },
      { sort: 'any', expected: 'createdAt' }
    ]
    params.forEach((o) => {
      expect(new StubSearchParams({ sort: o.sort as any }).sort).toBe(o.expected)
    })

    params = [
      { sort: 'field', expected: 'field' },
      { sort: 'createdAt', expected: 'createdAt' }
    ]
    params.forEach((o) => {
      expect(new StubSearchParams({ sort: o.sort as any }).sort).toBe(o.expected)
    })
  })
  test('sortDir prop', () => {
    let sut = new StubSearchParams()
    expect(sut.sortDir).toEqual('desc')
    sut = new StubSearchParams({ sort: null })
    expect(sut.sortDir).toEqual('desc')
    sut = new StubSearchParams({ sort: undefined })
    expect(sut.sortDir).toEqual('desc')
    sut = new StubSearchParams({ sort: '' })
    expect(sut.sortDir).toEqual('desc')

    const params = [
      { sortDir: null, expected: 'desc' },
      { sortDir: undefined, expected: 'desc' },
      { sortDir: '', expected: 'desc' },
      { sortDir: 'any', expected: 'desc' },
      { sortDir: 0, expected: 'desc' },
      { sortDir: -1, expected: 'desc' },
      { sortDir: 5.5, expected: 'desc' },
      { sortDir: true, expected: 'desc' },
      { sortDir: false, expected: 'desc' },
      { sortDir: {}, expected: 'desc' },
      { sortDir: 1, expected: 'desc' },
      { sortDir: 'asc', expected: 'asc' },
      { sortDir: 'Asc', expected: 'asc' },
      { sortDir: 'desc', expected: 'desc' },
      { sortDir: 'dEsc', expected: 'desc' }
    ]
    params.forEach((o) => {
      expect(
        new StubSearchParams({ sort: 'field', sortDir: o.sortDir as any }).sortDir
      ).toBe(o.expected)
    })
  })
  test('filters prop', () => {
    const sut = new StubSearchParams()
    expect(sut.filters).toEqual({})

    const params = [
      { filters: { unknown: 'test' }, expected: {} },
      { filters: { another: 123 }, expected: {} },
      { filters: { unknown: 'test', field: 'valid' }, expected: { field: { contains: 'valid' } } },
      { filters: { field: 'only valid' }, expected: { field: { contains: 'only valid' } } },
      { filters: { field: '' }, expected: {} },
      { filters: { field: null }, expected: {} },
      { filters: { field: undefined }, expected: {} },
      { filters: { field: true }, expected: { field: true } },
      { filters: { field: false }, expected: { field: false } }
    ]
    params.forEach(({ filters, expected }) => {
      const result = new StubSearchParams({ filters }).filters
      expect(result).toEqual(expected)
    })
  })
  test('joins prop', () => {
    const sut = new StubSearchParams()
    expect(sut.joins).toEqual([])

    const params = [
      { joins: ['unknown'], expected: [] },
      { joins: ['field'], expected: [] },
      { joins: ['any', 'thing'], expected: [] },
      { joins: [], expected: [] }
    ]
    params.forEach(({ joins, expected }) => {
      const result = new StubSearchParams({ joins }).joins
      expect(result).toEqual(expected)
    })
  })
  test('skip prop', () => {
    const params = [
      { page: 1, perPage: 15, expected: 0 },
      { page: 2, perPage: 15, expected: 15 },
      { page: 3, perPage: 15, expected: 30 },
      { page: 2, perPage: 10, expected: 10 },
      { page: 3, perPage: 10, expected: 20 },
      { page: 1, perPage: 5, expected: 0 },
      { page: 4, perPage: 5, expected: 15 }
    ]
    params.forEach(({ page, perPage, expected }) => {
      const sut = new StubSearchParams({ page, perPage })
      expect(sut.skip).toBe(expected)
    })
  })
})
