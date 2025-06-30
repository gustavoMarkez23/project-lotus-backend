import { Entity } from '@/domain/entities/module-common/entity'

type StubProps = {
  prop1: string
  prop2: number
}

class StubEntity extends Entity<StubProps> {
  public updateFields (obj: Partial<StubProps>): any {
    return this.prepareFieldsToUpdate(obj)
  }

  public addEvent (event: any): void {
    this.addDomainEvent(event)
  }

  public getEvents (): any[] {
    return this.pullDomainEvents()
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
  test('Should add and pull domain events correctly', () => {
    const event1 = { type: 'EVENT_1', payload: 'test1' }
    const event2 = { type: 'EVENT_2', payload: 'test2' }

    sut.addEvent(event1)
    sut.addEvent(event2)

    const events = sut.getEvents()
    expect(events).toHaveLength(2)
    expect(events).toEqual([event1, event2])
  })

  test('Should clear domain events after pulling them', () => {
    const event = { type: 'EVENT_1', payload: 'test' }

    sut.addEvent(event)
    const firstPull = sut.getEvents()
    expect(firstPull).toEqual([event])

    const secondPull = sut.getEvents()
    expect(secondPull).toEqual([])
  })
})
