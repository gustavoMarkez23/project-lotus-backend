import { Body, Controller, Get, HttpCode, Inject, Param, ParseIntPipe, Post } from '@nestjs/common'
import { ApiParam, ApiResponse, ApiTags } from '@nestjs/swagger'
import { GrupoPresenter } from '@/presentation/presenters/grupo-presenter'
import { type OutputGrupo } from '@/domain/dtos/module-estoque/grupo-dtos'
import { CreateGrupoRequestDto } from '@/presentation/dtos/grupo/create-grupo-request.dto'
import { CreateGrupo } from '@/domain/protocols/module-estoque/grupo/create-grupo'
import { GetGrupo } from '@/domain/protocols/module-estoque/grupo/get-grupo'

@ApiTags('grupos')
@Controller('grupos')
export class GrupoController {
  @Inject('CreateGrupoUsecase')
  private readonly createGrupo!: CreateGrupo

  @Inject('GetGrupoUsecase')
  private readonly getGrupo!: GetGrupo

  static GrupoToResponse (output: OutputGrupo): GrupoPresenter {
    return new GrupoPresenter(output)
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
}
