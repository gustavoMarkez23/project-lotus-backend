import { Body, Controller, Get, HttpCode, Inject, Param, ParseIntPipe, Patch, Post, Query } from '@nestjs/common'
import { ApiParam, ApiResponse, ApiTags, getSchemaPath } from '@nestjs/swagger'
import { GrupoCollectionPresenter, GrupoPresenter } from '@/presentation/presenters/grupo-presenter'
import { type OutputGrupo } from '@/domain/dtos/module-estoque/grupo-dtos'
import { CreateGrupo } from '@/domain/protocols/module-estoque/grupo/create-grupo'
import { GetGrupo } from '@/domain/protocols/module-estoque/grupo/get-grupo'
import { UpdateGrupo } from '@/domain/protocols/module-estoque/grupo/update-grupo'
import { CreateGrupoRequestDto } from '@/presentation/dtos/grupo/create-grupo-request.dto'
import { UpdateGrupoRequestDto } from '@/presentation/dtos/grupo/update-grupo-request.dto'
import { ActivateGrupo } from '@/domain/protocols/module-estoque/grupo/activate-grupo'
import { DeactivateGrupo } from '@/domain/protocols/module-estoque/grupo/deactivate-grupo'
import { SearchRequestDto } from '@/presentation/dtos/search.dto'
import { type OutputPaginationGrupo, SearchGrupo } from '@/domain/protocols/module-estoque/grupo'

@ApiTags('grupos')
@Controller('grupos')
export class GrupoController {
  @Inject('CreateGrupoUsecase')
  private readonly createGrupo!: CreateGrupo

  @Inject('GetGrupoUsecase')
  private readonly getGrupo!: GetGrupo

  @Inject('UpdateGrupoUsecase')
  private readonly updateGrupo!: UpdateGrupo

  @Inject('ActivateGrupoUsecase')
  private readonly activateGrupo!: ActivateGrupo

  @Inject('DeactivateGrupoUsecase')
  private readonly deactivateGrupo!: DeactivateGrupo

  @Inject('SearchGrupoUsecase')
  private readonly searchGrupo!: SearchGrupo

  static GrupoToResponse (output: OutputGrupo): GrupoPresenter {
    return new GrupoPresenter(output)
  }

  static SearchGrupoToResponse (output: OutputPaginationGrupo): GrupoCollectionPresenter {
    return new GrupoCollectionPresenter(output)
  }

  @Post()
  @HttpCode(201)
  @ApiResponse({ status: 201, description: 'Grupo criado', type: GrupoPresenter })
  @ApiResponse({ status: 422, description: 'Corpo da requisição com dados inválidos' })
  @ApiResponse({ status: 500, description: 'Erro interno do servidor' })
  async create (@Body() dto: CreateGrupoRequestDto): Promise<GrupoPresenter> {
    const output = await this.createGrupo.execute(dto)
    return GrupoController.GrupoToResponse(output)
  }

  @Get(':id')
  @HttpCode(200)
  @ApiParam({ name: 'id', type: Number, required: true, description: 'ID do grupo' })
  @ApiResponse({ status: 200, description: 'Grupo encontrado', type: GrupoPresenter })
  @ApiResponse({ status: 404, description: 'Grupo não encontrado' })
  @ApiResponse({ status: 500, description: 'Erro interno do servidor' })
  async findById (@Param('id', ParseIntPipe) id: number): Promise<GrupoPresenter> {
    const output = await this.getGrupo.execute(id)
    return GrupoController.GrupoToResponse(output)
  }

  @Patch(':id')
  @HttpCode(200)
  @ApiParam({ name: 'id', type: Number, description: 'ID do grupo a ser atualizado' })
  @ApiResponse({ status: 200, description: 'Grupo atualizado', type: GrupoPresenter })
  @ApiResponse({ status: 404, description: 'Grupo não encontrado' })
  @ApiResponse({ status: 422, description: 'Dados inválidos enviados' })
  @ApiResponse({ status: 500, description: 'Erro interno do servidor' })
  async update (
    @Param('id', ParseIntPipe) id: number,
      @Body() dto: UpdateGrupoRequestDto
  ): Promise<GrupoPresenter> {
    const output = await this.updateGrupo.execute({ ...dto, id })
    return GrupoController.GrupoToResponse(output)
  }

  @Patch(':id/activate')
  @HttpCode(200)
  @ApiParam({ name: 'id', type: Number })
  @ApiResponse({ status: 200, description: 'Grupo ativado', type: GrupoPresenter })
  @ApiResponse({ status: 404, description: 'Grupo não encontrado' })
  async activate (@Param('id') id: number): Promise<GrupoPresenter> {
    const output = await this.activateGrupo.execute(id)
    return GrupoController.GrupoToResponse(output)
  }

  @Patch(':id/deactivate')
  @HttpCode(200)
  @ApiParam({ name: 'id', type: Number })
  @ApiResponse({ status: 200, description: 'Grupo inativado', type: GrupoPresenter })
  @ApiResponse({ status: 404, description: 'Grupo não encontrado' })
  async deactivate (@Param('id') id: number): Promise<GrupoPresenter> {
    const output = await this.deactivateGrupo.execute(id)
    return GrupoController.GrupoToResponse(output)
  }

  @ApiResponse({
    status: 200,
    description: 'Lista paginada de grupos',
    schema: {
      type: 'object',
      properties: {
        meta: {
          type: 'object',
          properties: {
            total: { type: 'number' },
            currentPage: { type: 'number' },
            lastPage: { type: 'number' },
            perPage: { type: 'number' }
          }
        },
        data: {
          type: 'array',
          items: { $ref: getSchemaPath(GrupoPresenter) }
        }
      }
    }
  })
  @ApiResponse({ status: 422, description: 'Parâmetros de busca inválidos' })
  @ApiResponse({ status: 500, description: 'Erro interno do servidor' })
  @Get()
  async search (@Query() searchParams: SearchRequestDto): Promise<GrupoCollectionPresenter> {
    const output = await this.searchGrupo.execute(searchParams)
    return GrupoController.SearchGrupoToResponse(output)
  }
}
