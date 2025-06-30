export abstract class Entity<Props = any> {
  private domainEvents: any[] = []
  constructor (protected readonly props: Props) {}

  protected prepareFieldsToUpdate (obj: any): any {
    return Object.fromEntries(Object.entries(obj).filter(([_, value]) => value !== undefined))
  }

  protected addDomainEvent (event: any): void {
    this.domainEvents.push(event)
  }

  pullDomainEvents (): any[] {
    const events = [...this.domainEvents]
    this.domainEvents = []
    return events
  }

  toJSON (): Required<Props> {
    return Object.assign({}, this.props) as Required<Props>
  }
}
