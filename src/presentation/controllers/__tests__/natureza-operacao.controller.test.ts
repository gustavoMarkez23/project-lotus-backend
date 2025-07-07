import * as request from 'supertest'
import { type INestApplication } from '@nestjs/common'
import { Test, type TestingModule } from '@nestjs/testing'
import { applyGlobalConfig } from '@/global-config'
import { NaturezaOperacaoController } from '@/presentation/controllers/natureza-operacao.controller'
import { type CreateNaturezaOperacaoRequestDto } from '@/presentation/dtos/natureza-operacao/create-natureza-operacao-request.dto'
import { faker } from '@faker-js/faker'
import { mockActivateNaturezaOperacaoUsecase, mockCreateNaturezaOperacaoUsecase, mockDeactivateNaturezaOperacaoUsecase, mockgetNaturezaOperacaoUsecase, mockOutputNaturezaOperacao, mockSearchNaturezaOperacaoUsecase, mockUpdateNaturezaOperacaoUsecase } from '@/domain/mocks'
import { type UpdateNaturezaOperacaoRequestDto } from '@/presentation/dtos/natureza-operacao/update-natureza-operacao-request.dto'
import { type ActivateNaturezaOperacao, type CreateNaturezaOperacao, type DeactivateNaturezaOperacao, type GetNaturezaOperacao, type UpdateNaturezaOperacao } from '@/domain/protocols/module-common/natureza-operacao'
import { NotFoundError } from '@/domain/errors/not-found-error'
import { type SearchNaturezaOperacao } from '@/domain/protocols/module-common/natureza-operacao/search-natureza-operacao'

describe('NaturezaOperacaoController', () => {
  let app: INestApplication
  const endpoint = '/naturezaoperacao'
  let naturezaOperacaoId: number
  let mockDtoCreate: CreateNaturezaOperacaoRequestDto
  let mockDtoUpdate: UpdateNaturezaOperacaoRequestDto
  let createNaturezaOperacaoUsecaseStub: CreateNaturezaOperacao
  let getNaturezaOperacaoUsecaseStub: GetNaturezaOperacao
  let updateNaturezaOperacaoUsecaseStub: UpdateNaturezaOperacao
  let activateNaturezaOperacaoUsecaseStub: ActivateNaturezaOperacao
  let deactivateNaturezaOperacaoUsecaseStub: DeactivateNaturezaOperacao
  let searchNaturezaOperacaoUsecaseStub: SearchNaturezaOperacao

  beforeAll(async () => {
    createNaturezaOperacaoUsecaseStub = mockCreateNaturezaOperacaoUsecase()
    getNaturezaOperacaoUsecaseStub = mockgetNaturezaOperacaoUsecase()
    updateNaturezaOperacaoUsecaseStub = mockUpdateNaturezaOperacaoUsecase()
    activateNaturezaOperacaoUsecaseStub = mockActivateNaturezaOperacaoUsecase()
    deactivateNaturezaOperacaoUsecaseStub = mockDeactivateNaturezaOperacaoUsecase()
    searchNaturezaOperacaoUsecaseStub = mockSearchNaturezaOperacaoUsecase()
    const module: TestingModule = await Test.createTestingModule({
      controllers: [NaturezaOperacaoController],
      providers: [
        {
          provide: 'CreateNaturezaOperacaoUsecase',
          useValue: createNaturezaOperacaoUsecaseStub
        },
        {
          provide: 'GetNaturezaOperacaoUsecase',
          useValue: getNaturezaOperacaoUsecaseStub
        },
        {
          provide: 'UpdateNaturezaOperacaoUsecase',
          useValue: updateNaturezaOperacaoUsecaseStub
        },
        {
          provide: 'ActivateNaturezaOperacaoUsecase',
          useValue: activateNaturezaOperacaoUsecaseStub
        },
        {
          provide: 'DeactivateNaturezaOperacaoUsecase',
          useValue: deactivateNaturezaOperacaoUsecaseStub
        },
        {
          provide: 'SearchNaturezaOperacaoUsecase',
          useValue: searchNaturezaOperacaoUsecaseStub
        }
      ]
    }).compile()
    app = module.createNestApplication()
    app.useLogger(false)

    applyGlobalConfig(app)
    await app.init()
  })
  beforeEach(() => {
    naturezaOperacaoId = faker.number.int()
    mockDtoCreate = {
      cfop: faker.string.alpha({ length: { min: 4, max: 4 } }),
      descricao: faker.person.firstName()
    }
    mockDtoUpdate = mockDtoCreate
  })
  describe('/POST naturezaoperacao', () => {
    test('Should return 422 when invalid descricao is provided', async () => {
      const mockInvalidRequest = { ...mockDtoCreate, descricao: '' }
      await request(app.getHttpServer())
        .post(endpoint)
        .send(mockInvalidRequest)
        .expect(422)
    })
    test('Should return 422 when invalid cfop is provided', async () => {
      const mockInvalidRequest = { ...mockDtoCreate, cfop: '' }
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
        .send(mockDtoCreate)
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
  describe('/GET/:id naturezaoperacao', () => {
    test('Should return 404 if natureza operacao does not exist', async () => {
      jest.spyOn(getNaturezaOperacaoUsecaseStub, 'execute').mockRejectedValueOnce(new NotFoundError(`NaturezaOperacao not found using ID ${naturezaOperacaoId}`))

      const response = await request(app.getHttpServer())
        .get(`${endpoint}/${naturezaOperacaoId}`)
        .expect(404)

      expect(response.body.message).toBe(`NaturezaOperacao not found using ID ${naturezaOperacaoId}`)
    })
    test('Should return bad request (400) when id is not a number', async () => {
      const naturezaOperacaoId = 'abc'

      const response = await request(app.getHttpServer())
        .get(`${endpoint}/${naturezaOperacaoId}`)
        .expect(400)

      expect(response.body.message).toContain('Validation failed')
    })
    test('should return internal server error (500) if an unexpected exception occurs', async () => {
      jest.spyOn(getNaturezaOperacaoUsecaseStub, 'execute').mockRejectedValueOnce(new Error('Unexpected error'))

      const response = await request(app.getHttpServer())
        .get(`${endpoint}/${naturezaOperacaoId}`)
        .expect(500)

      expect(response.body.message).toBe('Internal server error')
    })

    test('Should return 200 and the NaturezaOperacao when found', async () => {
      const mockNaturezaOperacao = mockOutputNaturezaOperacao()
      jest.spyOn(getNaturezaOperacaoUsecaseStub, 'execute').mockResolvedValueOnce(mockNaturezaOperacao)

      const response = await request(app.getHttpServer())
        .get(`${endpoint}/${mockNaturezaOperacao.id}`)
        .expect(200)

      expect(response.body.data.id).toBe(mockNaturezaOperacao.id)
      expect(response.body.data.descricao).toBe(mockNaturezaOperacao.descricao)
    })
    test('Should return 200 and the natureza operacao when found with updatedAt and deletedAt as null', async () => {
      const mockNaturezaOperacao = mockOutputNaturezaOperacao()
      mockNaturezaOperacao.updatedAt = null
      mockNaturezaOperacao.deletedAt = null

      jest.spyOn(getNaturezaOperacaoUsecaseStub, 'execute').mockResolvedValueOnce(mockNaturezaOperacao)

      const response = await request(app.getHttpServer())
        .get(`${endpoint}/${mockNaturezaOperacao.id}`)
        .expect(200)

      expect(response.body.data.id).toBe(mockNaturezaOperacao.id)
      expect(response.body.data.updatedAt).toBeNull()
      expect(response.body.data.deletedAt).toBeNull()
    })
    test('Should return 200 and the natureza operacao when found with updatedAt and deletedAt as Date', async () => {
      const mockNaturezaOperacao = mockOutputNaturezaOperacao()
      const now = new Date()
      mockNaturezaOperacao.updatedAt = now
      mockNaturezaOperacao.deletedAt = now

      jest.spyOn(getNaturezaOperacaoUsecaseStub, 'execute').mockResolvedValueOnce(mockNaturezaOperacao)

      const response = await request(app.getHttpServer())
        .get(`${endpoint}/${mockNaturezaOperacao.id}`)
        .expect(200)

      expect(response.body.data.id).toBe(mockNaturezaOperacao.id)
      expect(response.body.data.updatedAt).toBe(now.toISOString())
      expect(response.body.data.deletedAt).toBe(now.toISOString())
    })
  })
  describe('/PATCH naturezaoperacao/:id', () => {
    test('Should return 422 when invalid descricao is provided', async () => {
      const mockInvalidRequest = { ...mockDtoCreate, descricao: '' }
      await request(app.getHttpServer())
        .post(endpoint)
        .send(mockInvalidRequest)
        .expect(422)
    })
    test('Should return 422 when invalid cfop is provided', async () => {
      const mockInvalidRequest = { ...mockDtoCreate, cfop: '' }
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
    test('Should return 404 when natureza operacao is not found', async () => {
      jest.spyOn(updateNaturezaOperacaoUsecaseStub, 'execute').mockRejectedValueOnce(new NotFoundError(`NaturezaOperacao not found using ID ${naturezaOperacaoId}`))

      const response = await request(app.getHttpServer())
        .patch(`${endpoint}/${naturezaOperacaoId}`)
        .send(mockDtoUpdate)
        .expect(404)

      expect(response.body.message).toContain(`NaturezaOperacao not found using ID ${naturezaOperacaoId}`)
    })

    test('Should return bad request (400) when id is not a number', async () => {
      const invalidNaturezaOperacaoId = 'abc'

      const response = await request(app.getHttpServer())
        .patch(`${endpoint}/${invalidNaturezaOperacaoId}`)
        .send(mockDtoUpdate)
        .expect(400)

      expect(response.body.message).toContain('Validation failed')
    })
    test('Should return 200 when natureza operacao is successfully updated', async () => {
      const mockNaturezaOperacao = mockOutputNaturezaOperacao()

      jest.spyOn(updateNaturezaOperacaoUsecaseStub, 'execute').mockResolvedValueOnce(mockNaturezaOperacao)

      const response = await request(app.getHttpServer())
        .patch(`${endpoint}/${mockNaturezaOperacao.id}`)
        .send(mockDtoUpdate)
        .expect(200)

      expect(updateNaturezaOperacaoUsecaseStub.execute).toHaveBeenCalledWith({ ...mockDtoUpdate, id: mockNaturezaOperacao.id })
      expect(response.body.data.id).toBe(mockNaturezaOperacao.id)
      expect(response.body.data.descricao).toBe(mockNaturezaOperacao.descricao)
    })
  })
  describe('/PATCH naturezaoperacao/:id/activate', () => {
    test('Should return 404 if naturezaoperacao is not found', async () => {
      jest.spyOn(activateNaturezaOperacaoUsecaseStub, 'execute').mockRejectedValueOnce(new NotFoundError(`NaturezaOperacao not found using ID ${naturezaOperacaoId}`))

      const response = await request(app.getHttpServer())
        .patch(`${endpoint}/${naturezaOperacaoId}/activate`)
        .expect(404)

      expect(response.body.message).toBe(`NaturezaOperacao not found using ID ${naturezaOperacaoId}`)
    })

    test('Should return 500 if an unexpected error occurs', async () => {
      jest.spyOn(activateNaturezaOperacaoUsecaseStub, 'execute').mockRejectedValueOnce(new Error('Unexpected'))

      const response = await request(app.getHttpServer())
        .patch(`${endpoint}/${naturezaOperacaoId}/activate`)
        .expect(500)

      expect(response.body.message).toBe('Internal server error')
    })

    test('Should return 200 when naturezaoperacao is activated successfully', async () => {
      const mockNaturezaOperacaoOutput = mockOutputNaturezaOperacao()
      jest.spyOn(activateNaturezaOperacaoUsecaseStub, 'execute').mockResolvedValueOnce(mockNaturezaOperacaoOutput)

      const response = await request(app.getHttpServer())
        .patch(`${endpoint}/${naturezaOperacaoId}/activate`)
        .expect(200)

      expect(response.body.data.id).toBe(mockNaturezaOperacaoOutput.id)
      expect(activateNaturezaOperacaoUsecaseStub.execute).toHaveBeenCalledWith(naturezaOperacaoId)
    })
  })
  describe('/PATCH naturezaoperacao/:id/deactivate', () => {
    test('Should return 404 if naturezaoperacao is not found', async () => {
      jest.spyOn(deactivateNaturezaOperacaoUsecaseStub, 'execute').mockRejectedValueOnce(new NotFoundError(`NaturezaOperacao not found using ID ${naturezaOperacaoId}`))

      const response = await request(app.getHttpServer())
        .patch(`${endpoint}/${naturezaOperacaoId}/deactivate`)
        .expect(404)

      expect(response.body.message).toBe(`NaturezaOperacao not found using ID ${naturezaOperacaoId}`)
    })
    test('Should return 500 if an unexpected error occurs', async () => {
      jest.spyOn(deactivateNaturezaOperacaoUsecaseStub, 'execute').mockRejectedValueOnce(new Error('Unexpected'))

      const response = await request(app.getHttpServer())
        .patch(`${endpoint}/${naturezaOperacaoId}/deactivate`)
        .expect(500)

      expect(response.body.message).toBe('Internal server error')
    })
    test('Should return 200 when naturezaoperacao is deactivated successfully', async () => {
      const mockNaturezaOperacao = mockOutputNaturezaOperacao()
      jest.spyOn(deactivateNaturezaOperacaoUsecaseStub, 'execute').mockResolvedValueOnce(mockNaturezaOperacao)

      const response = await request(app.getHttpServer())
        .patch(`${endpoint}/${naturezaOperacaoId}/deactivate`)
        .expect(200)

      expect(response.body.data.id).toBe(mockNaturezaOperacao.id)
      expect(deactivateNaturezaOperacaoUsecaseStub.execute).toHaveBeenCalledWith(naturezaOperacaoId)
    })
  })
  describe('/GET naturezaoperacao', () => {
    test('Should return 422 when query parameters are invalid', async () => {
      const invalidSearchQuery = { invalid_property: 'invalid_property' }

      const response = await request(app.getHttpServer())
        .get(endpoint)
        .query(invalidSearchQuery)
        .expect(422)

      expect(response.body.message).toEqual([
        'property invalid_property should not exist'
      ])
    })
    test('Should return 500 when an unexpected error occurs during search', async () => {
      const validSearchQuery = { filters: JSON.stringify({ descricao: 'Avis', ativo: 'true' }) }

      jest.spyOn(searchNaturezaOperacaoUsecaseStub, 'execute').mockRejectedValueOnce(new Error('Unexpected error'))

      const response = await request(app.getHttpServer())
        .get(endpoint)
        .query(validSearchQuery)
        .expect(500)

      expect(response.body.message).toContain('Internal server error')
    })
    test('Should return 500 when an unexpected error if invalid json is provided', async () => {
      const response = await request(app.getHttpServer())
        .get(endpoint)
        .query({ filters: 'invalid_json' })
        .expect(400)

      expect(response.body.message).toContain('Invalid JSON format for filters')
    })
    test('Should search for natureza operacao successfully', async () => {
      const validSearchQuery = { filters: JSON.stringify({ descricao: 'Avis', ativo: 'true' }) }

      await request(app.getHttpServer())
        .get(endpoint)
        .query(validSearchQuery)
        .expect(200)
    })
  })
})
