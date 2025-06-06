import { type INestApplication, ValidationPipe } from '@nestjs/common'
import { EntityValidationErrorFilter } from './infra/filters/entity-validation.filter'

export const applyGlobalConfig = (app: INestApplication): void => {
  app.enableCors()
  app.useGlobalPipes(
    new ValidationPipe({
      errorHttpStatusCode: 422,
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true
    })
  )

  app.useGlobalFilters(new EntityValidationErrorFilter())
}
