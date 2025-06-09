import { Body, Controller, HttpCode, Inject, Post } from '@nestjs/common'
import { ApiResponse, ApiTags } from '@nestjs/swagger'
import { CreateMarcaRequestDto } from '@/presentation/dtos/marca/create-marca-request.dto'
import { MarcaPresenter } from '@/presentation/presenters/marca-presenter'
import { CreateMarca } from '@/domain/protocols/module-estoque/marca/create-marca'
import { type OutputMarca } from '@/domain/dtos/module-estoque/marca-dtos'

@ApiTags('marcas')
@Controller('marcas')
export class MarcaController {
  @Inject('CreateMarcaUsecase')
  private readonly createMarca!: CreateMarca

  static MarcaToResponse (output: OutputMarca): MarcaPresenter {
    return new MarcaPresenter(output)
  }

  @Post()
  @HttpCode(201)
  @ApiResponse({ status: 201, description: 'Marca criada', type: MarcaPresenter })
  @ApiResponse({ status: 422, description: 'Corpo da requisição com dados inválidos' })
  @ApiResponse({ status: 500, description: 'Erro interno do servidor' })
  async create (@Body() dto: CreateMarcaRequestDto): Promise<MarcaPresenter> {
    const output = await this.createMarca.execute(dto)
    return MarcaController.MarcaToResponse(output)
  }
}
