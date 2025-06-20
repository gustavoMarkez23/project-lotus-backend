import * as request from 'supertest'
import { type INestApplication } from '@nestjs/common'
import { Test, type TestingModule } from '@nestjs/testing'
import { applyGlobalConfig } from '@/global-config'
import { type CreateLocalEstoque } from '@/domain/protocols/module-estoque/local-estoque/create-local-estoque'
import { LocalEstoqueController } from '@/presentation/controllers/local-estoque.controller'
import { mockOutputLocalEstoque } from '@/domain/mocks'
import { mockCreateLocalEstoqueUsecase } from '@/application/mocks'

describe('LocalEstoqueController', () => {
  let app: INestApplication
  let createLocalEstoqueUsecaseStub: CreateLocalEstoque

  beforeAll(async () => {
    createLocalEstoqueUsecaseStub = mockCreateLocalEstoqueUsecase()
    const module: TestingModule = await Test.createTestingModule({
      controllers: [LocalEstoqueController],
      providers: [
        {
          provide: 'CreateLocalEstoqueUsecase',
          useValue: createLocalEstoqueUsecaseStub
        }
      ]
    }).compile()
    app = module.createNestApplication()
    app.useLogger(false)

    applyGlobalConfig(app)
    await app.init()
  })
  describe('/POST localEstoques', () => {
    test('Should return 422 when invalid data is provided', async () => {
      const mockInvalidRequest = { descricao: '' }
      await request(app.getHttpServer())
        .post('/localestoque')
        .send(mockInvalidRequest)
        .expect(422)
    })
    test('Should return 422 when non-allowed fields are sent', async () => {
      const createDto = { descricao: 'Local estoque Teste', invalidField: 'not allowed' }

      const response = await request(app.getHttpServer())
        .post('/localestoque')
        .send(createDto)
        .expect(422)

      expect(response.body.message).toContain('property invalidField should not exist')
    })
    test('Should return internal server error (500) if an unexpected exception occurs', async () => {
      const createDto = { descricao: 'Local estoque Teste' }

      jest.spyOn(createLocalEstoqueUsecaseStub, 'execute').mockRejectedValueOnce(new Error('Unexpected error'))

      const response = await request(app.getHttpServer())
        .post('/localestoque')
        .send(createDto)
        .expect(500)

      expect(response.body.message).toBe('Internal server error')
    })
    test('Should create a new local estoque with success', async () => {
      const mockLocalEstoqueOutput = mockOutputLocalEstoque()
      const createLocalEstoqueDto = { descricao: mockLocalEstoqueOutput.descricao }

      await request(app.getHttpServer())
        .post('/localestoque')
        .send(createLocalEstoqueDto)
        .expect(201)

      expect(createLocalEstoqueUsecaseStub.execute).toHaveBeenCalledWith(createLocalEstoqueDto)
    })
  })
})
