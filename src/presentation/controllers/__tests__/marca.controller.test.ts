import * as request from 'supertest'
import { type INestApplication } from '@nestjs/common'
import { Test, type TestingModule } from '@nestjs/testing'
import { MarcaController } from '@/presentation/controllers/marca.controller'
import { type CreateMarca } from '@/domain/protocols/module-estoque/marca/create-marca'
import { applyGlobalConfig } from '@/global-config'
import { mockActivateMarcaUsecase, mockCreateMarcaUsecase, mockDeactivateMarcaUsecase, mockgetMarcaUsecase, mockOutputMarca, mockSearchMarcaUsecase, mockUpdateMarcaUsecase } from '@/domain/mocks'
import { type SearchMarca, type ActivateMarca, type DeactivateMarca, type GetMarca, type UpdateMarca } from '@/domain/protocols/module-estoque/marca'
import { type UpdateMarcaRequestDto } from '@/presentation/dtos/marca/update-marca-request.dto'
import { NotFoundError } from '@/domain/errors/not-found-error'
import { faker } from '@faker-js/faker/'

describe('MarcaController', () => {
  let app: INestApplication
  let createMarcaUsecaseStub: CreateMarca
  let getMarcaUsecaseStub: GetMarca
  let updateMarcaUsecaseStub: UpdateMarca
  let activateMarcaUsecaseStub: ActivateMarca
  let deactivateMarcaUsecaseStub: DeactivateMarca
  let searchMarcaUsecaseStub: SearchMarca
  let marcaId: number
  let dtoFake: UpdateMarcaRequestDto
  const endpoint = '/marcas'

  beforeAll(async () => {
    createMarcaUsecaseStub = mockCreateMarcaUsecase()
    getMarcaUsecaseStub = mockgetMarcaUsecase()
    updateMarcaUsecaseStub = mockUpdateMarcaUsecase()
    activateMarcaUsecaseStub = mockActivateMarcaUsecase()
    deactivateMarcaUsecaseStub = mockDeactivateMarcaUsecase()
    searchMarcaUsecaseStub = mockSearchMarcaUsecase()
    const module: TestingModule = await Test.createTestingModule({
      controllers: [MarcaController],
      providers: [
        {
          provide: 'CreateMarcaUsecase',
          useValue: createMarcaUsecaseStub
        },
        {
          provide: 'GetMarcaUsecase',
          useValue: getMarcaUsecaseStub
        },
        {
          provide: 'UpdateMarcaUsecase',
          useValue: updateMarcaUsecaseStub
        },
        {
          provide: 'ActivateMarcaUsecase',
          useValue: activateMarcaUsecaseStub
        },
        {
          provide: 'DeactivateMarcaUsecase',
          useValue: deactivateMarcaUsecaseStub
        },
        {
          provide: 'SearchMarcaUsecase',
          useValue: searchMarcaUsecaseStub
        }
      ]
    }).compile()
    app = module.createNestApplication()
    app.useLogger(false)

    applyGlobalConfig(app)
    await app.init()
  })
  beforeEach(() => {
    marcaId = faker.number.int()
    dtoFake = {
      descricao: faker.commerce.department()
    }
  })
  describe('/POST marcas', () => {
    test('Should return 422 when invalid data is provided', async () => {
      const mockInvalidRequest = { descricao: '' }
      await request(app.getHttpServer())
        .post(endpoint)
        .send(mockInvalidRequest)
        .expect(422)
    })
    test('Should return 422 when non-allowed fields are sent', async () => {
      const createMarcaDto = { descricao: 'Marca Teste', invalidField: 'not allowed' }

      const response = await request(app.getHttpServer())
        .post(endpoint)
        .send(createMarcaDto)
        .expect(422)

      expect(response.body.message).toContain('property invalidField should not exist')
    })
    test('Should return internal server error (500) if an unexpected exception occurs', async () => {
      const createMarcaDto = { descricao: 'Marca Teste' }

      jest.spyOn(createMarcaUsecaseStub, 'execute').mockRejectedValueOnce(new Error('Unexpected error'))

      const response = await request(app.getHttpServer())
        .post(endpoint)
        .send(createMarcaDto)
        .expect(500)

      expect(response.body.message).toBe('Internal server error')
    })
    test('Should create a new marca with success', async () => {
      const mockMarcaOutput = mockOutputMarca()
      const createMarcaDto = { descricao: mockMarcaOutput.descricao }

      await request(app.getHttpServer())
        .post(endpoint)
        .send(createMarcaDto)
        .expect(201)

      expect(createMarcaUsecaseStub.execute).toHaveBeenCalledWith(createMarcaDto)
    })
  })
  describe('/GET/:id marcas', () => {
    test('Should return 404 if marca does not exist', async () => {
      jest.spyOn(getMarcaUsecaseStub, 'execute').mockRejectedValueOnce(new NotFoundError(`Marca not found using ID ${marcaId}`))

      const response = await request(app.getHttpServer())
        .get(`${endpoint}/${marcaId}`)
        .expect(404)

      expect(response.body.message).toBe(`Marca not found using ID ${marcaId}`)
    })
    test('Should return bad request (400) when id is not a number', async () => {
      const invalidmarcaId = 'abc'

      const response = await request(app.getHttpServer())
        .get(`${endpoint}/${invalidmarcaId}`)
        .expect(400)

      expect(response.body.message).toContain('Validation failed')
    })
    test('should return internal server error (500) if an unexpected exception occurs', async () => {
      jest.spyOn(getMarcaUsecaseStub, 'execute').mockRejectedValueOnce(new Error('Unexpected error'))

      const response = await request(app.getHttpServer())
        .get(`${endpoint}/${marcaId}`)
        .expect(500)

      expect(response.body.message).toBe('Internal server error')
    })

    test('Should return 200 and the marca when found', async () => {
      const mockMarca = mockOutputMarca()
      jest.spyOn(getMarcaUsecaseStub, 'execute').mockResolvedValueOnce(mockMarca)

      const response = await request(app.getHttpServer())
        .get(`${endpoint}/${mockMarca.id}`)
        .expect(200)

      expect(response.body.data.id).toBe(mockMarca.id)
      expect(response.body.data.descricao).toBe(mockMarca.descricao)
    })

    test('Should return 200 and the marca when found with updatedAt and deletedAt as null', async () => {
      const mockMarca = mockOutputMarca()
      mockMarca.updatedAt = null
      mockMarca.deletedAt = null

      jest.spyOn(getMarcaUsecaseStub, 'execute').mockResolvedValueOnce(mockMarca)

      const response = await request(app.getHttpServer())
        .get(`${endpoint}/${mockMarca.id}`)
        .expect(200)

      expect(response.body.data.id).toBe(mockMarca.id)
      expect(response.body.data.updatedAt).toBeNull()
      expect(response.body.data.deletedAt).toBeNull()
    })
    test('Should return 200 and the marca when found with updatedAt and deletedAt as Date', async () => {
      const mockMarca = mockOutputMarca()
      const now = new Date()
      mockMarca.updatedAt = now
      mockMarca.deletedAt = now

      jest.spyOn(getMarcaUsecaseStub, 'execute').mockResolvedValueOnce(mockMarca)

      const response = await request(app.getHttpServer())
        .get(`${endpoint}/${mockMarca.id}`)
        .expect(200)

      expect(response.body.data.id).toBe(mockMarca.id)
      expect(response.body.data.updatedAt).toBe(now.toISOString())
      expect(response.body.data.deletedAt).toBe(now.toISOString())
    })
  })
  describe('/PATCH marcas/:id', () => {
    test('Should return 404 when marca is not found', async () => {
      jest.spyOn(updateMarcaUsecaseStub, 'execute').mockRejectedValueOnce(new NotFoundError(`Marca not found using ID ${marcaId}`))

      const response = await request(app.getHttpServer())
        .patch(`${endpoint}/${marcaId}`)
        .send(dtoFake)
        .expect(404)

      expect(response.body.message).toContain(`Marca not found using ID ${marcaId}`)
    })

    test('Should return bad request (400) when id is not a number', async () => {
      const invalidMarcaId = 'abc'

      const response = await request(app.getHttpServer())
        .patch(`${endpoint}/${invalidMarcaId}`)
        .send(dtoFake)
        .expect(400)

      expect(response.body.message).toContain('Validation failed')
    })
    test('Should return 200 when marca is successfully updated', async () => {
      const mockMarca = mockOutputMarca()

      jest.spyOn(updateMarcaUsecaseStub, 'execute').mockResolvedValueOnce(mockMarca)

      const response = await request(app.getHttpServer())
        .patch(`${endpoint}/${mockMarca.id}`)
        .send(dtoFake)
        .expect(200)

      expect(updateMarcaUsecaseStub.execute).toHaveBeenCalledWith({ ...dtoFake, id: mockMarca.id })
      expect(response.body.data.id).toBe(mockMarca.id)
      expect(response.body.data.descricao).toBe(mockMarca.descricao)
    })
  })
  describe('/PATCH marcas/:id/activate', () => {
    test('Should return 404 if marca is not found', async () => {
      jest.spyOn(activateMarcaUsecaseStub, 'execute').mockRejectedValueOnce(new NotFoundError(`Marca not found using ID ${marcaId}`))

      const response = await request(app.getHttpServer())
        .patch(`${endpoint}/${marcaId}/activate`)
        .expect(404)

      expect(response.body.message).toBe(`Marca not found using ID ${marcaId}`)
    })

    test('Should return 500 if an unexpected error occurs', async () => {
      jest.spyOn(activateMarcaUsecaseStub, 'execute').mockRejectedValueOnce(new Error('Unexpected'))

      const response = await request(app.getHttpServer())
        .patch(`${endpoint}/${marcaId}/activate`)
        .expect(500)

      expect(response.body.message).toBe('Internal server error')
    })

    test('Should return 200 when marca is activated successfully', async () => {
      const mockMarcaOutput = mockOutputMarca()
      jest.spyOn(activateMarcaUsecaseStub, 'execute').mockResolvedValueOnce(mockMarcaOutput)

      const response = await request(app.getHttpServer())
        .patch(`${endpoint}/${marcaId}/activate`)
        .expect(200)

      expect(response.body.data.id).toBe(mockMarcaOutput.id)
      expect(activateMarcaUsecaseStub.execute).toHaveBeenCalledWith(marcaId)
    })
  })
  describe('/PATCH marcas/:id/deactivate', () => {
    test('Should return 404 if marca is not found', async () => {
      jest.spyOn(deactivateMarcaUsecaseStub, 'execute').mockRejectedValueOnce(new NotFoundError(`Marca not found using ID ${marcaId}`))

      const response = await request(app.getHttpServer())
        .patch(`${endpoint}/${marcaId}/deactivate`)
        .expect(404)

      expect(response.body.message).toBe(`Marca not found using ID ${marcaId}`)
    })
    test('Should return 500 if an unexpected error occurs', async () => {
      jest.spyOn(deactivateMarcaUsecaseStub, 'execute').mockRejectedValueOnce(new Error('Unexpected'))

      const response = await request(app.getHttpServer())
        .patch(`${endpoint}/${marcaId}/deactivate`)
        .expect(500)

      expect(response.body.message).toBe('Internal server error')
    })
    test('Should return 200 when marca is deactivated successfully', async () => {
      const mockMarcaOutput = mockOutputMarca()
      jest.spyOn(deactivateMarcaUsecaseStub, 'execute').mockResolvedValueOnce(mockMarcaOutput)

      const response = await request(app.getHttpServer())
        .patch(`${endpoint}/${marcaId}/deactivate`)
        .expect(200)

      expect(response.body.data.id).toBe(mockMarcaOutput.id)
      expect(deactivateMarcaUsecaseStub.execute).toHaveBeenCalledWith(marcaId)
    })
  })
  describe('/GET marcas', () => {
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

      jest.spyOn(searchMarcaUsecaseStub, 'execute').mockRejectedValueOnce(new Error('Unexpected error'))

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
    test('Should search for marcas successfully', async () => {
      const validSearchQuery = { filters: JSON.stringify({ descricao: 'Avis', ativo: 'true' }) }

      await request(app.getHttpServer())
        .get(endpoint)
        .query(validSearchQuery)
        .expect(200)
    })
  })
})
