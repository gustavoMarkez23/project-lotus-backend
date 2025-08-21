export abstract class AbstractDomainEvent {
  readonly dateTimeOccurred: Date

  constructor () {
    this.dateTimeOccurred = new Date()
  }
}
