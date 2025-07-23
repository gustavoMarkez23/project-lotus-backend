export class InvalidOperationError extends Error {
  constructor (public message: string) {
    super(message)
    this.name = 'InvalidOperationError'
  }
}
