export interface EventHandler<Input> {
  handle(input: Input): void | Promise<void>
}
