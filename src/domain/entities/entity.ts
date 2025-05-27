export abstract class Entity<Props = any> {
  constructor (protected readonly props: Props) {}
  protected protectedFieldsToUpdate (obj: any): any {
    return Object.fromEntries(Object.entries(obj).filter(([_, value]) => value !== undefined))
  }

  toJSON (): Required<Props> {
    return Object.assign({}, this.props) as Required<Props>
  }
}
