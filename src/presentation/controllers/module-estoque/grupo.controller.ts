import { Body, Controller, HttpCode, Inject, Post } from '@nestjs/common'
import { ApiResponse, ApiTags } from '@nestjs/swagger'
import { CreateMarcaRequestDto } from '@/presentation/dtos/marca/create-marca-request.dto'
import { MarcaPresenter } from '@/presentation/presenters/marca-presenter'
import { CreateGrupo } from '@/domain/protocols/module-estoque/grupo/create-grupo'
import { type OutputGrupo } from '@/domain/dtos/module-estoque/grupo-dtos'
import { GrupoPresenter } from '@/presentation/presenters/grupo-presenter'

@ApiTags('grupos')
@Controller('grupos')
export class GrupoController {
  @Inject('CreateGrupoUsecase')
  private readonly createGrupo!: CreateGrupo

  static GrupoToResponse (output: OutputGrupo): GrupoPresenter {
    return new MarcaPresenter(output)
  }

  @Post()
  @HttpCode(201)
  @ApiResponse({ status: 201, description: 'Grupo criado', type: GrupoPresenter })
  @ApiResponse({ status: 422, description: 'Corpo da requisição com dados inválidos' })
  @ApiResponse({ status: 500, description: 'Erro interno do servidor' })
  async create (@Body() dto: CreateMarcaRequestDto): Promise<MarcaPresenter> {
    const output = await this.createGrupo.execute(dto)
    return GrupoController.GrupoToResponse(output)
  }
}
