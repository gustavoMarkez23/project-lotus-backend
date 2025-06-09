import { Body, Controller, HttpCode, Inject, Post } from '@nestjs/common'
import { ApiResponse, ApiTags } from '@nestjs/swagger'
import { CreateUnidadeMedida } from '@/domain/protocols/module-estoque/unidade-medida/create-unidade-medida'
import { type OutputUnidadeMedida } from '@/domain/dtos/module-estoque/unidade-medida-dtos'
import { UnidadeMedidaPresenter } from '@/presentation/presenters/unidade-medida-presenter'
import { CreateUnidadeMedidaRequestDto } from '@/presentation/dtos/unidade-medida/create-unidade-medida-request.dto'

@ApiTags('unidademedidas')
@Controller('unidademedidas')
export class UnidadeMedidaController {
  @Inject('CreateUnidadeMedidaUsecase')
  private readonly createUnidadeMedida!: CreateUnidadeMedida

  static UnidadeMedidaToResponse (output: OutputUnidadeMedida): UnidadeMedidaPresenter {
    return new UnidadeMedidaPresenter(output)
  }

  @Post()
  @HttpCode(201)
  @ApiResponse({ status: 201, description: 'Unidade medida criada', type: UnidadeMedidaPresenter })
  @ApiResponse({ status: 422, description: 'Corpo da requisição com dados inválidos' })
  @ApiResponse({ status: 500, description: 'Erro interno do servidor' })
  async create (@Body() dto: CreateUnidadeMedidaRequestDto): Promise<UnidadeMedidaPresenter> {
    const output = await this.createUnidadeMedida.execute(dto)
    return UnidadeMedidaController.UnidadeMedidaToResponse(output)
  }
}
