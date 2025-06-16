import * as request from 'supertest'
import { type INestApplication } from '@nestjs/common'
import { Test, type TestingModule } from '@nestjs/testing'
import { mockCreateNaturezaOperacaoUsecase } from '@/application/mocks'
import { applyGlobalConfig } from '@/global-config'
import { type CreateNaturezaOperacao } from '@/domain/protocols/module-common/natureza-operacao/create-natureza-operacao'
import { NaturezaOperacaoController } from '../natureza-operacao.controller'
import { type CreateNaturezaOperacaoRequestDto } from '@/presentation/dtos/natureza-operacao/create-natureza-operacao-request.dto'
import { faker } from '@faker-js/faker'
import { mockOutputNaturezaOperacao } from '@/domain/mocks'

describe('NaturezaOperacaoController', () => {
  let app: INestApplication
  let createNaturezaOperacaoUsecaseStub: CreateNaturezaOperacao
  const endpoint = '/naturezaoperacao'
  let mockRequest: CreateNaturezaOperacaoRequestDto

  beforeAll(async () => {
    createNaturezaOperacaoUsecaseStub = mockCreateNaturezaOperacaoUsecase()
    const module: TestingModule = await Test.createTestingModule({
      controllers: [NaturezaOperacaoController],
      providers: [
        {
          provide: 'CreateNaturezaOperacaoUsecase',
          useValue: createNaturezaOperacaoUsecaseStub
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
      cfop: faker.string.alpha({ length: { min: 4, max: 4 } }),
      descricao: faker.person.firstName()
    }
  })
  describe('/POST naturezaoperacao', () => {
    test('Should return 422 when invalid descricao is provided', async () => {
      const mockInvalidRequest = { ...mockRequest, descricao: '' }
      await request(app.getHttpServer())
        .post(endpoint)
        .send(mockInvalidRequest)
        .expect(422)
    })
    test('Should return 422 when invalid cfop is provided', async () => {
      const mockInvalidRequest = { ...mockRequest, cfop: '' }
      await request(app.getHttpServer())
        .post(endpoint)
        .send(mockInvalidRequest)
        .expect(422)
    })
    test('Should return 422 when non-allowed fields are sent', async () => {
      const createDto = { descricao: 'Natureza Teste', invalidField: 'not allowed' }

      const response = await request(app.getHttpServer())
        .post(endpoint)
        .send(createDto)
        .expect(422)

      expect(response.body.message).toContain('property invalidField should not exist')
    })
    test('Should return internal server error (500) if an unexpected exception occurs', async () => {
      jest.spyOn(createNaturezaOperacaoUsecaseStub, 'execute').mockRejectedValueOnce(new Error('Unexpected error'))

      const response = await request(app.getHttpServer())
        .post(endpoint)
        .send(mockRequest)
        .expect(500)

      expect(response.body.message).toBe('Internal server error')
    })
    test('Should create a new grupo with success', async () => {
      const mockNaturezaOperacaoOutput = mockOutputNaturezaOperacao()
      const createNaturezaOperacaoDto = { descricao: mockNaturezaOperacaoOutput.descricao, cfop: mockNaturezaOperacaoOutput.cfop }

      await request(app.getHttpServer())
        .post(endpoint)
        .send(createNaturezaOperacaoDto)
        .expect(201)

      expect(createNaturezaOperacaoUsecaseStub.execute).toHaveBeenCalledWith(createNaturezaOperacaoDto)
    })
  })
})
