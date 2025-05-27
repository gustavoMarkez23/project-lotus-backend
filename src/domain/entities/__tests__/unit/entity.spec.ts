import { Entity } from '@/domain/entities/entity'

type StubProps = {
  prop1: string
  prop2: number
}

class StubEntity extends Entity<StubProps> {}

describe('Entity', () => {
  test('Should convert a entity to a Javascript Object', () => {
    const props: StubProps = { prop1: 'value1', prop2: 2 }
    const entity = new StubEntity(props)
    expect(entity.toJSON()).toStrictEqual({ ...props })
  })
})
