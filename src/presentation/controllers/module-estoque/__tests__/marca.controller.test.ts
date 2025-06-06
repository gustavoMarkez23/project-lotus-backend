import * as request from 'supertest'
import { type INestApplication } from '@nestjs/common'
import { Test, type TestingModule } from '@nestjs/testing'
import { MarcaController } from '@/presentation/controllers/module-estoque/marca.controller'
import { type CreateMarca } from '@/domain/protocols/module-estoque/marca/create-marca'
import { mockCreateMarcaUsecase } from '@/application/mocks'
import { applyGlobalConfig } from '@/global-config'
import { mockOutputMarca } from '@/domain/mocks'

describe('MarcaController', () => {
  let app: INestApplication
  let createMarcaUsecaseStub: CreateMarca

  beforeAll(async () => {
    createMarcaUsecaseStub = mockCreateMarcaUsecase()
    const module: TestingModule = await Test.createTestingModule({
      controllers: [MarcaController],
      providers: [
        {
          provide: 'CreateMarcaUsecase',
          useValue: createMarcaUsecaseStub
        }
      ]
    }).compile()
    app = module.createNestApplication()
    app.useLogger(false)

    applyGlobalConfig(app)
    await app.init()
  })
  describe('/POST marcas', () => {
    test('Should return 422 when invalid data is provided', async () => {
      const mockInvalidRequest = { descricao: '' }
      await request(app.getHttpServer())
        .post('/marcas')
        .send(mockInvalidRequest)
        .expect(422)
    })
    test('Should return 422 when non-allowed fields are sent', async () => {
      const createMarcaDto = { descricao: 'Marca Teste', invalidField: 'not allowed' }

      const response = await request(app.getHttpServer())
        .post('/marcas')
        .send(createMarcaDto)
        .expect(422)

      expect(response.body.message).toContain('property invalidField should not exist')
    })
    test('Should return internal server error (500) if an unexpected exception occurs', async () => {
      const createMarcaDto = { descricao: 'Marca Teste' }

      jest.spyOn(createMarcaUsecaseStub, 'execute').mockRejectedValueOnce(new Error('Unexpected error'))

      const response = await request(app.getHttpServer())
        .post('/marcas')
        .send(createMarcaDto)
        .expect(500)

      expect(response.body.message).toBe('Internal server error')
    })
    test('Should create a new marca with success', async () => {
      const mockMarcaOutput = mockOutputMarca()
      const createMarcaDto = { descricao: mockMarcaOutput.descricao }

      await request(app.getHttpServer())
        .post('/marcas')
        .send(createMarcaDto)
        .expect(201)

      expect(createMarcaUsecaseStub.execute).toHaveBeenCalledWith(createMarcaDto)
    })
  })
})
