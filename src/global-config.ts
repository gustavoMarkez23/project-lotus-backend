import { type INestApplication } from '@nestjs/common'
import { EntityValidationErrorFilter } from './infra/filters/entity-validation.filter'

export const applyGlobalConfig = (app: INestApplication): void => {
  app.enableCors()

  app.useGlobalFilters(new EntityValidationErrorFilter())
}
