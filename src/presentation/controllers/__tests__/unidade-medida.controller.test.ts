import * as request from 'supertest'
import { mockCreateUnidadeMedidaUsecase } from '@/application/mocks'
import { type CreateUnidadeMedida } from '@/domain/protocols/module-estoque/unidade-medida/create-unidade-medida'
import { type INestApplication } from '@nestjs/common'
import { Test, type TestingModule } from '@nestjs/testing'
import { UnidadeMedidaController } from '@/presentation/controllers/unidade-medida.controller'
import { applyGlobalConfig } from '@/global-config'
import { faker } from '@faker-js/faker'
import { type CreateUnidadeMedidaRequestDto } from '@/presentation/dtos/unidade-medida/create-unidade-medida-request.dto'
import { mockOutputUnidadeMedida } from '@/domain/mocks'

describe('UnidadeMedidaController', () => {
  let app: INestApplication
  let createUnidadeMedidaUsecaseStub: CreateUnidadeMedida
  const endpoint = '/unidademedidas'
  let mockRequest: CreateUnidadeMedidaRequestDto

  beforeAll(async () => {
    createUnidadeMedidaUsecaseStub = mockCreateUnidadeMedidaUsecase()
    const module: TestingModule = await Test.createTestingModule({
      controllers: [UnidadeMedidaController],
      providers: [
        {
          provide: 'CreateUnidadeMedidaUsecase',
          useValue: createUnidadeMedidaUsecaseStub
        }
      ]
    }).compile()
    app = module.createNestApplication()
    app.useLogger(false)

    applyGlobalConfig(app)
    await app.init()
  })

  beforeEach(() => {
    mockRequest = {
      codigo: faker.string.alpha({ length: { min: 2, max: 2 } }),
      descricao: faker.person.firstName()
    }
  })
  describe('/POST unidademedidas', () => {
    test('Should return 422 when invalid descricao is provided', async () => {
      const mockInvalidRequest = { ...mockRequest, descricao: '' }
      await request(app.getHttpServer())
        .post(endpoint)
        .send(mockInvalidRequest)
        .expect(422)
    })
    test('Should return 422 when invalid codigo is provided', async () => {
      const mockInvalidRequest = { ...mockRequest, codigo: '' }
      await request(app.getHttpServer())
        .post(endpoint)
        .send(mockInvalidRequest)
        .expect(422)
    })
    test('Should return 422 when non-allowed fields are sent', async () => {
      const createDto = { ...mockRequest, invalidField: 'not allowed' }

      const response = await request(app.getHttpServer())
        .post(endpoint)
        .send(createDto)
        .expect(422)

      expect(response.body.message).toContain('property invalidField should not exist')
    })
    test('Should return internal server error (500) if an unexpected exception occurs', async () => {
      const createDto = mockRequest

      jest.spyOn(createUnidadeMedidaUsecaseStub, 'execute').mockRejectedValueOnce(new Error('Unexpected error'))

      const response = await request(app.getHttpServer())
        .post(endpoint)
        .send(createDto)
        .expect(500)

      expect(response.body.message).toBe('Internal server error')
    })
    test('Should create a new unidade de medida with success', async () => {
      const mockUnidadeMedidaOutput = mockOutputUnidadeMedida()
      const createUnidadeMedidaDto = { descricao: mockUnidadeMedidaOutput.descricao, codigo: mockUnidadeMedidaOutput.codigo }

      await request(app.getHttpServer())
        .post(endpoint)
        .send(createUnidadeMedidaDto)
        .expect(201)

      expect(createUnidadeMedidaUsecaseStub.execute).toHaveBeenCalledWith(createUnidadeMedidaDto)
    })
  })
})
