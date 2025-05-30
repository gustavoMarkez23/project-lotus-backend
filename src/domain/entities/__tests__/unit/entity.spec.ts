import { Entity } from '@/domain/entities/module-common/entity'

type StubProps = {
  prop1: string
  prop2: number
}

class StubEntity extends Entity<StubProps> {
  public updateFields (obj: Partial<StubProps>): any {
    return this.prepareFieldsToUpdate(obj)
  }
}

describe('Entity', () => {
  const props: StubProps = { prop1: 'value1', prop2: 2 }
  let sut: StubEntity
  beforeEach(() => {
    sut = new StubEntity(props)
  })
  test('Should convert a entity to a Javascript Object', () => {
    const props: StubProps = { prop1: 'value1', prop2: 2 }
    expect(sut.toJSON()).toStrictEqual({ ...props })
  })
  test('Should filter out undefined fields using protectedFieldsToUpdate', () => {
    const input = {
      prop1: undefined,
      prop2: 3
    }

    const result = sut.updateFields(input)
    expect(result).toStrictEqual({ prop2: 3 })
  })
})
