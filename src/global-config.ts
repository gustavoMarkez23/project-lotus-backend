import { type INestApplication, ValidationPipe } from '@nestjs/common'
import { EntityValidationErrorFilter } from '@/presentation/exceptions/entity-validation.filter'
import { NotFoundErrorFilter } from '@/presentation/exceptions/not-found-error.filter'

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

  app.useGlobalFilters(
    new NotFoundErrorFilter(),
    new EntityValidationErrorFilter()
  )
}
