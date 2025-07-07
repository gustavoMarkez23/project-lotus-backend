import * as request from 'supertest'
import { type INestApplication } from '@nestjs/common'
import { Test, type TestingModule } from '@nestjs/testing'
import { applyGlobalConfig } from '@/global-config'
import { mockActivateGrupoUsecase, mockCreateGrupoUsecase, mockDeactivateGrupoUsecase, mockgetGrupoUsecase, mockOutputGrupo, mockSearchGrupoUsecase, mockUpdateGrupoUsecase } from '@/domain/mocks'
import { GrupoController } from '@/presentation/controllers/grupo.controller'
import { faker } from '@faker-js/faker'
import { NotFoundError } from '@/domain/errors/not-found-error'
import { type UpdateGrupoRequestDto } from '@/presentation/dtos/grupo/update-grupo-request.dto'
import { type ActivateGrupo, type CreateGrupo, type DeactivateGrupo, type GetGrupo, type SearchGrupo, type UpdateGrupo } from '@/domain/protocols/module-estoque/grupo'

describe('GrupoController', () => {
  const endpoint = '/grupos'
  let app: INestApplication
  let createGrupoUsecaseStub: CreateGrupo
  let getGrupoUsecaseStub: GetGrupo
  let updateGrupoUsecaseStub: UpdateGrupo
  let activateGrupoUsecaseStub: ActivateGrupo
  let deactivateGrupoUsecaseStub: DeactivateGrupo
  let searchGrupoUsecaseStub: SearchGrupo
  let groupId: number
  let dtoFake: UpdateGrupoRequestDto

  beforeAll(async () => {
    createGrupoUsecaseStub = mockCreateGrupoUsecase()
    getGrupoUsecaseStub = mockgetGrupoUsecase()
    updateGrupoUsecaseStub = mockUpdateGrupoUsecase()
    activateGrupoUsecaseStub = mockActivateGrupoUsecase()
    deactivateGrupoUsecaseStub = mockDeactivateGrupoUsecase()
    searchGrupoUsecaseStub = mockSearchGrupoUsecase()
    const module: TestingModule = await Test.createTestingModule({
      controllers: [GrupoController],
      providers: [
        {
          provide: 'CreateGrupoUsecase',
          useValue: createGrupoUsecaseStub
        },
        {
          provide: 'GetGrupoUsecase',
          useValue: getGrupoUsecaseStub
        },
        {
          provide: 'UpdateGrupoUsecase',
          useValue: updateGrupoUsecaseStub
        },
        {
          provide: 'ActivateGrupoUsecase',
          useValue: activateGrupoUsecaseStub
        },
        {
          provide: 'DeactivateGrupoUsecase',
          useValue: deactivateGrupoUsecaseStub
        },
        {
          provide: 'SearchGrupoUsecase',
          useValue: searchGrupoUsecaseStub
        }
      ]
    }).compile()
    app = module.createNestApplication()
    app.useLogger(false)

    applyGlobalConfig(app)
    await app.init()
  })
  beforeEach(() => {
    groupId = faker.number.int()
    dtoFake = {
      descricao: faker.commerce.department()
    }
  })
  describe('/POST grupos', () => {
    test('Should return 422 when invalid data is provided', async () => {
      const mockInvalidRequest = { descricao: '' }
      await request(app.getHttpServer())
        .post(endpoint)
        .send(mockInvalidRequest)
        .expect(422)
    })
    test('Should return 422 when non-allowed fields are sent', async () => {
      const createDto = { descricao: 'Grupo Teste', invalidField: 'not allowed' }

      const response = await request(app.getHttpServer())
        .post(endpoint)
        .send(createDto)
        .expect(422)

      expect(response.body.message).toContain('property invalidField should not exist')
    })
    test('Should return internal server error (500) if an unexpected exception occurs', async () => {
      const createDto = { descricao: 'Grupo Teste' }

      jest.spyOn(createGrupoUsecaseStub, 'execute').mockRejectedValueOnce(new Error('Unexpected error'))

      const response = await request(app.getHttpServer())
        .post(endpoint)
        .send(createDto)
        .expect(500)

      expect(response.body.message).toBe('Internal server error')
    })
    test('Should create a new grupo with success', async () => {
      const mockGrupoOutput = mockOutputGrupo()
      const createGrupoDto = { descricao: mockGrupoOutput.descricao }

      await request(app.getHttpServer())
        .post(endpoint)
        .send(createGrupoDto)
        .expect(201)

      expect(createGrupoUsecaseStub.execute).toHaveBeenCalledWith(createGrupoDto)
    })
  })
  describe('/GET/:id grupos', () => {
    test('Should return 404 if grupo does not exist', async () => {
      jest.spyOn(getGrupoUsecaseStub, 'execute').mockRejectedValueOnce(new NotFoundError(`Grupo not found using ID ${groupId}`))

      const response = await request(app.getHttpServer())
        .get(`${endpoint}/${groupId}`)
        .expect(404)

      expect(response.body.message).toBe(`Grupo not found using ID ${groupId}`)
    })
    test('Should return bad request (400) when id is not a number', async () => {
      const invalidGroupId = 'abc'

      const response = await request(app.getHttpServer())
        .get(`${endpoint}/${invalidGroupId}`)
        .expect(400)

      expect(response.body.message).toContain('Validation failed')
    })
    test('should return internal server error (500) if an unexpected exception occurs', async () => {
      jest.spyOn(getGrupoUsecaseStub, 'execute').mockRejectedValueOnce(new Error('Unexpected error'))

      const response = await request(app.getHttpServer())
        .get(`${endpoint}/${groupId}`)
        .expect(500)

      expect(response.body.message).toBe('Internal server error')
    })

    test('Should return 200 and the grupo when found', async () => {
      const mockGrupo = mockOutputGrupo()
      jest.spyOn(getGrupoUsecaseStub, 'execute').mockResolvedValueOnce(mockGrupo)

      const response = await request(app.getHttpServer())
        .get(`${endpoint}/${mockGrupo.id}`)
        .expect(200)

      expect(response.body.data.id).toBe(mockGrupo.id)
      expect(response.body.data.descricao).toBe(mockGrupo.descricao)
    })

    test('Should return 200 and the grupo when found with updatedAt and deletedAt as null', async () => {
      const mockGrupo = mockOutputGrupo()
      mockGrupo.updatedAt = null
      mockGrupo.deletedAt = null

      jest.spyOn(getGrupoUsecaseStub, 'execute').mockResolvedValueOnce(mockGrupo)

      const response = await request(app.getHttpServer())
        .get(`${endpoint}/${mockGrupo.id}`)
        .expect(200)

      expect(response.body.data.id).toBe(mockGrupo.id)
      expect(response.body.data.updatedAt).toBeNull()
      expect(response.body.data.deletedAt).toBeNull()
    })
    test('Should return 200 and the grupo when found with updatedAt and deletedAt as Date', async () => {
      const mockGrupo = mockOutputGrupo()
      const now = new Date()
      mockGrupo.updatedAt = now
      mockGrupo.deletedAt = now

      jest.spyOn(getGrupoUsecaseStub, 'execute').mockResolvedValueOnce(mockGrupo)

      const response = await request(app.getHttpServer())
        .get(`${endpoint}/${mockGrupo.id}`)
        .expect(200)

      expect(response.body.data.id).toBe(mockGrupo.id)
      expect(response.body.data.updatedAt).toBe(now.toISOString())
      expect(response.body.data.deletedAt).toBe(now.toISOString())
    })
  })
  describe('/PATCH grupos/:id', () => {
    test('Should return 404 when group is not found', async () => {
      jest.spyOn(updateGrupoUsecaseStub, 'execute').mockRejectedValueOnce(new NotFoundError(`Grupo not found using ID ${groupId}`))

      const response = await request(app.getHttpServer())
        .patch(`${endpoint}/${groupId}`)
        .send(dtoFake)
        .expect(404)

      expect(response.body.message).toContain(`Grupo not found using ID ${groupId}`)
    })
    test('Should return bad request (400) when id is not a number', async () => {
      const invalidGroupId = 'abc'

      const response = await request(app.getHttpServer())
        .patch(`${endpoint}/${invalidGroupId}`)
        .send(dtoFake)
        .expect(400)

      expect(response.body.message).toContain('Validation failed')
    })
    test('Should return 200 when grupo is successfully updated', async () => {
      const mockGrupo = mockOutputGrupo()

      jest.spyOn(updateGrupoUsecaseStub, 'execute').mockResolvedValueOnce(mockGrupo)

      const response = await request(app.getHttpServer())
        .patch(`${endpoint}/${mockGrupo.id}`)
        .send(dtoFake)
        .expect(200)

      expect(updateGrupoUsecaseStub.execute).toHaveBeenCalledWith({ ...dtoFake, id: mockGrupo.id })
      expect(response.body.data.id).toBe(mockGrupo.id)
      expect(response.body.data.descricao).toBe(mockGrupo.descricao)
    })
  })
  describe('/PATCH grupos/:id/activate', () => {
    test('Should return 404 if grupo is not found', async () => {
      jest.spyOn(activateGrupoUsecaseStub, 'execute').mockRejectedValueOnce(new NotFoundError(`Grupo not found using ID ${groupId}`))

      const response = await request(app.getHttpServer())
        .patch(`${endpoint}/${groupId}/activate`)
        .expect(404)

      expect(response.body.message).toBe(`Grupo not found using ID ${groupId}`)
    })

    test('Should return 500 if an unexpected error occurs', async () => {
      jest.spyOn(activateGrupoUsecaseStub, 'execute').mockRejectedValueOnce(new Error('Unexpected'))

      const response = await request(app.getHttpServer())
        .patch(`${endpoint}/${groupId}/activate`)
        .expect(500)

      expect(response.body.message).toBe('Internal server error')
    })

    test('Should return 200 when grupo is activated successfully', async () => {
      const mockGrupoOutput = mockOutputGrupo()
      jest.spyOn(activateGrupoUsecaseStub, 'execute').mockResolvedValueOnce(mockGrupoOutput)

      const response = await request(app.getHttpServer())
        .patch(`${endpoint}/${groupId}/activate`)
        .expect(200)

      expect(response.body.data.id).toBe(mockGrupoOutput.id)
      expect(activateGrupoUsecaseStub.execute).toHaveBeenCalledWith(groupId)
    })
  })
  describe('/PATCH grupos/:id/deactivate', () => {
    test('Should return 404 if grupo is not found', async () => {
      jest.spyOn(deactivateGrupoUsecaseStub, 'execute').mockRejectedValueOnce(new NotFoundError(`Grupo not found using ID ${groupId}`))

      const response = await request(app.getHttpServer())
        .patch(`${endpoint}/${groupId}/deactivate`)
        .expect(404)

      expect(response.body.message).toBe(`Grupo not found using ID ${groupId}`)
    })
    test('Should return 500 if an unexpected error occurs', async () => {
      jest.spyOn(deactivateGrupoUsecaseStub, 'execute').mockRejectedValueOnce(new Error('Unexpected'))

      const response = await request(app.getHttpServer())
        .patch(`${endpoint}/${groupId}/deactivate`)
        .expect(500)

      expect(response.body.message).toBe('Internal server error')
    })
    test('Should return 200 when grupo is deactivated successfully', async () => {
      const mockGrupoOutput = mockOutputGrupo()
      jest.spyOn(deactivateGrupoUsecaseStub, 'execute').mockResolvedValueOnce(mockGrupoOutput)

      const response = await request(app.getHttpServer())
        .patch(`${endpoint}/${groupId}/deactivate`)
        .expect(200)

      expect(response.body.data.id).toBe(mockGrupoOutput.id)
      expect(deactivateGrupoUsecaseStub.execute).toHaveBeenCalledWith(groupId)
    })
  })
  describe('/GET grupos', () => {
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

      jest.spyOn(searchGrupoUsecaseStub, 'execute').mockRejectedValueOnce(new Error('Unexpected error'))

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
