import { ClassSerializerInterceptor, type INestApplication, ValidationPipe } from '@nestjs/common'
import { WrapperDataInterceptor } from '@/presentation/interceptors/wrapper-data.interceptor'
import { Reflector } from '@nestjs/core'
import { DomainExceptionFilter } from '@/presentation/exceptions/domain-exception.filter'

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

  app.useGlobalInterceptors(
    new WrapperDataInterceptor(),
    new ClassSerializerInterceptor(app.get(Reflector))
  )

  app.useGlobalFilters(new DomainExceptionFilter())
}
