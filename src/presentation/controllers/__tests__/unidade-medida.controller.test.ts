import * as request from 'supertest'
import { faker } from '@faker-js/faker'
import { applyGlobalConfig } from '@/global-config'
import { type CreateUnidadeMedida } from '@/domain/protocols/module-estoque/unidade-medida/create-unidade-medida'
import { type INestApplication } from '@nestjs/common'
import { Test, type TestingModule } from '@nestjs/testing'
import { UnidadeMedidaController } from '@/presentation/controllers/unidade-medida.controller'
import { type CreateUnidadeMedidaRequestDto } from '@/presentation/dtos/unidade-medida/create-unidade-medida-request.dto'
import { mockActivateUnidadeMedidaUsecase, mockCreateUnidadeMedidaUsecase, mockDeactivateUnidadeMedidaUsecase, mockgetUnidadeMedidaUsecase, mockOutputUnidadeMedida, mockSearchUnidadeMedidaUsecase, mockUpdateUnidadeMedidaUsecase } from '@/domain/mocks'
import { type ActivateUnidadeMedida, type DeactivateUnidadeMedida, type GetUnidadeMedida, type SearchUnidadeMedida, type UpdateUnidadeMedida } from '@/domain/protocols/module-estoque/unidade-medida'
import { NotFoundError } from '@/domain/errors/not-found-error'

describe('UnidadeMedidaController', () => {
  const endpoint = '/unidademedidas'
  let app: INestApplication
  let mockRequest: CreateUnidadeMedidaRequestDto
  let unidadeMedidaCodigo: string
  let createUnidadeMedidaUsecaseStub: CreateUnidadeMedida
  let getUnidadeMedidaUsecaseStub: GetUnidadeMedida
  let updateUnidadeMedidaUsecaseStub: UpdateUnidadeMedida
  let activateUnidadeMedidaUsecaseStub: ActivateUnidadeMedida
  let deactivateUnidadeMedidaUsecaseStub: DeactivateUnidadeMedida
  let searchUnidadeMedidaUsecaseStub: SearchUnidadeMedida

  beforeAll(async () => {
    createUnidadeMedidaUsecaseStub = mockCreateUnidadeMedidaUsecase()
    getUnidadeMedidaUsecaseStub = mockgetUnidadeMedidaUsecase()
    updateUnidadeMedidaUsecaseStub = mockUpdateUnidadeMedidaUsecase()
    activateUnidadeMedidaUsecaseStub = mockActivateUnidadeMedidaUsecase()
    deactivateUnidadeMedidaUsecaseStub = mockDeactivateUnidadeMedidaUsecase()
    searchUnidadeMedidaUsecaseStub = mockSearchUnidadeMedidaUsecase()
    const module: TestingModule = await Test.createTestingModule({
      controllers: [UnidadeMedidaController],
      providers: [
        {
          provide: 'CreateUnidadeMedidaUsecase',
          useValue: createUnidadeMedidaUsecaseStub
        },
        {
          provide: 'GetUnidadeMedidaUsecase',
          useValue: getUnidadeMedidaUsecaseStub
        },
        {
          provide: 'UpdateUnidadeMedidaUsecase',
          useValue: updateUnidadeMedidaUsecaseStub
        },
        {
          provide: 'ActivateUnidadeMedidaUsecase',
          useValue: activateUnidadeMedidaUsecaseStub
        },
        {
          provide: 'DeactivateUnidadeMedidaUsecase',
          useValue: deactivateUnidadeMedidaUsecaseStub
        },
        {
          provide: 'SearchUnidadeMedidaUsecase',
          useValue: searchUnidadeMedidaUsecaseStub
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
    unidadeMedidaCodigo = mockRequest.codigo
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
  describe('/GET/:codigo unidademedidas', () => {
    test('Should return 404 if unidademedida does not exist', async () => {
      jest.spyOn(getUnidadeMedidaUsecaseStub, 'execute').mockRejectedValueOnce(new NotFoundError(`UnidadeMedida not found using CODIGO ${unidadeMedidaCodigo}`))

      const response = await request(app.getHttpServer())
        .get(`${endpoint}/${unidadeMedidaCodigo}`)
        .expect(404)

      expect(response.body.message).toBe(`UnidadeMedida not found using CODIGO ${unidadeMedidaCodigo}`)
    })
    test('should return internal server error (500) if an unexpected exception occurs', async () => {
      jest.spyOn(getUnidadeMedidaUsecaseStub, 'execute').mockRejectedValueOnce(new Error('Unexpected error'))

      const response = await request(app.getHttpServer())
        .get(`${endpoint}/${unidadeMedidaCodigo}`)
        .expect(500)

      expect(response.body.message).toBe('Internal server error')
    })
    test('Should return 200 and the unidademedida when found', async () => {
      const mockUnidadeMedida = mockOutputUnidadeMedida()
      jest.spyOn(getUnidadeMedidaUsecaseStub, 'execute').mockResolvedValueOnce(mockUnidadeMedida)

      const response = await request(app.getHttpServer())
        .get(`${endpoint}/${mockUnidadeMedida.codigo}`)
        .expect(200)

      expect(response.body.data.codigo).toBe(mockUnidadeMedida.codigo)
      expect(response.body.data.descricao).toBe(mockUnidadeMedida.descricao)
    })
    test('Should return 200 and the marca when found with updatedAt and deletedAt as null', async () => {
      const mockUnidadeMedida = mockOutputUnidadeMedida()
      mockUnidadeMedida.updatedAt = null
      mockUnidadeMedida.deletedAt = null

      jest.spyOn(getUnidadeMedidaUsecaseStub, 'execute').mockResolvedValueOnce(mockUnidadeMedida)

      const response = await request(app.getHttpServer())
        .get(`${endpoint}/${mockUnidadeMedida.codigo}`)
        .expect(200)

      expect(response.body.data.codigo).toBe(mockUnidadeMedida.codigo)
      expect(response.body.data.updatedAt).toBeNull()
      expect(response.body.data.deletedAt).toBeNull()
    })
    test('Should return 200 and the marca when found with updatedAt and deletedAt as Date', async () => {
      const mockUnidadeMedida = mockOutputUnidadeMedida()
      const now = new Date()
      mockUnidadeMedida.updatedAt = now
      mockUnidadeMedida.deletedAt = now

      jest.spyOn(getUnidadeMedidaUsecaseStub, 'execute').mockResolvedValueOnce(mockUnidadeMedida)

      const response = await request(app.getHttpServer())
        .get(`${endpoint}/${mockUnidadeMedida.codigo}`)
        .expect(200)

      expect(response.body.data.codigo).toBe(mockUnidadeMedida.codigo)
      expect(response.body.data.updatedAt).toBe(now.toISOString())
      expect(response.body.data.deletedAt).toBe(now.toISOString())
    })
  })
  describe('/PATCH unidademedidas/:codigo', () => {
    test('Should return 404 when unidademedida is not found', async () => {
      jest.spyOn(updateUnidadeMedidaUsecaseStub, 'execute').mockRejectedValueOnce(new NotFoundError(`UnidadeMedida not found using CODIGO ${unidadeMedidaCodigo}`))

      const response = await request(app.getHttpServer())
        .patch(`${endpoint}/${unidadeMedidaCodigo}`)
        .send({ descricao: mockRequest.descricao })
        .expect(404)

      expect(response.body.message).toContain(`UnidadeMedida not found using CODIGO ${unidadeMedidaCodigo}`)
    })

    test('Should return 200 when marca is successfully updated', async () => {
      const mockUnidadeMedida = mockOutputUnidadeMedida()

      jest.spyOn(updateUnidadeMedidaUsecaseStub, 'execute').mockResolvedValueOnce(mockUnidadeMedida)

      const response = await request(app.getHttpServer())
        .patch(`${endpoint}/${mockUnidadeMedida.codigo}`)
        .send({ descricao: mockRequest.descricao })
        .expect(200)

      expect(updateUnidadeMedidaUsecaseStub.execute).toHaveBeenCalledWith({ ...mockRequest, codigo: mockUnidadeMedida.codigo })
      expect(response.body.data.codigo).toBe(mockUnidadeMedida.codigo)
      expect(response.body.data.descricao).toBe(mockUnidadeMedida.descricao)
    })
  })
  describe('/PATCH unidademedidas/:codigo/activate', () => {
    test('Should return 404 if unidademedidas is not found', async () => {
      jest.spyOn(activateUnidadeMedidaUsecaseStub, 'execute').mockRejectedValueOnce(new NotFoundError(`UnidadeMedida not found using CODIGO ${unidadeMedidaCodigo}`))

      const response = await request(app.getHttpServer())
        .patch(`${endpoint}/${unidadeMedidaCodigo}/activate`)
        .expect(404)

      expect(response.body.message).toBe(`UnidadeMedida not found using CODIGO ${unidadeMedidaCodigo}`)
    })

    test('Should return 500 if an unexpected error occurs', async () => {
      jest.spyOn(activateUnidadeMedidaUsecaseStub, 'execute').mockRejectedValueOnce(new Error('Unexpected'))

      const response = await request(app.getHttpServer())
        .patch(`${endpoint}/${unidadeMedidaCodigo}/activate`)
        .expect(500)

      expect(response.body.message).toBe('Internal server error')
    })

    test('Should return 200 when unidademedidas is activated successfully', async () => {
      const mockUnidadeMedidaOutput = mockOutputUnidadeMedida()
      jest.spyOn(activateUnidadeMedidaUsecaseStub, 'execute').mockResolvedValueOnce(mockUnidadeMedidaOutput)

      const response = await request(app.getHttpServer())
        .patch(`${endpoint}/${unidadeMedidaCodigo}/activate`)
        .expect(200)

      expect(response.body.data.codigo).toBe(mockUnidadeMedidaOutput.codigo)
      expect(activateUnidadeMedidaUsecaseStub.execute).toHaveBeenCalledWith(unidadeMedidaCodigo)
    })
  })
  describe('/PATCH unidademedidas/:codigo/deactivate', () => {
    test('Should return 404 if unidademedidas is not found', async () => {
      jest.spyOn(deactivateUnidadeMedidaUsecaseStub, 'execute').mockRejectedValueOnce(new NotFoundError(`UnidadeMedida not found using CODIGO ${unidadeMedidaCodigo}`))

      const response = await request(app.getHttpServer())
        .patch(`${endpoint}/${unidadeMedidaCodigo}/deactivate`)
        .expect(404)

      expect(response.body.message).toBe(`UnidadeMedida not found using CODIGO ${unidadeMedidaCodigo}`)
    })
    test('Should return 500 if an unexpected error occurs', async () => {
      jest.spyOn(deactivateUnidadeMedidaUsecaseStub, 'execute').mockRejectedValueOnce(new Error('Unexpected'))

      const response = await request(app.getHttpServer())
        .patch(`${endpoint}/${unidadeMedidaCodigo}/deactivate`)
        .expect(500)

      expect(response.body.message).toBe('Internal server error')
    })
    test('Should return 200 when unidademedidas is deactivated successfully', async () => {
      const mockUnidadeMedidaOutput = mockOutputUnidadeMedida()
      jest.spyOn(deactivateUnidadeMedidaUsecaseStub, 'execute').mockResolvedValueOnce(mockUnidadeMedidaOutput)

      const response = await request(app.getHttpServer())
        .patch(`${endpoint}/${unidadeMedidaCodigo}/deactivate`)
        .expect(200)

      expect(response.body.data.codigo).toBe(mockUnidadeMedidaOutput.codigo)
      expect(deactivateUnidadeMedidaUsecaseStub.execute).toHaveBeenCalledWith(unidadeMedidaCodigo)
    })
  })
  describe('/GET unidademedidas', () => {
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

      jest.spyOn(searchUnidadeMedidaUsecaseStub, 'execute').mockRejectedValueOnce(new Error('Unexpected error'))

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
    test('Should search for unidademedida successfully', async () => {
      const validSearchQuery = { filters: JSON.stringify({ descricao: 'Avis', ativo: 'true' }) }

      await request(app.getHttpServer())
        .get(endpoint)
        .query(validSearchQuery)
        .expect(200)
    })
  })
})
