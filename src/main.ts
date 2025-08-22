import { NestFactory } from '@nestjs/core'
import { AppModule } from '@/app.module'
import { FastifyAdapter, type NestFastifyApplication } from '@nestjs/platform-fastify'
import { applyGlobalConfig } from '@/global-config'
import { type INestApplication } from '@nestjs/common'
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger'
import { EnvConfigService } from '@/infra/config/env-config/env-config.service'

async function bootstrap (): Promise<void> {
  try {
    const app = await NestFactory.create<NestFastifyApplication>(AppModule, new FastifyAdapter())
    applySwaggerConfig(app)
    applyGlobalConfig(app)
    const port = app.get(EnvConfigService).getAppPort()
    console.log(`Run in port: ${port}`)
    await app.listen(port, '0000')
  } catch (error) {
    console.log(error)
  }
}
const applySwaggerConfig = (app: INestApplication): void => {
  const config = new DocumentBuilder()
    .setTitle('Lotus')
    .setDescription('Documentação API - Lotus')
    .setVersion('1.0.0')
    .setExternalDoc('Postman Collection', '/docs-json')
    .build()
  const document = SwaggerModule.createDocument(app, config)
  SwaggerModule.setup('docs', app, document)
}
void bootstrap()
