import { type INestApplication } from '@nestjs/common'

export const applyGlobalConfig = (app: INestApplication): void => {
  app.enableCors()
}
