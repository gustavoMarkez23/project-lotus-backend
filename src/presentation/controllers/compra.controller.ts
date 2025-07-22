import { Body, Controller, Get, HttpCode, Inject, Param, ParseIntPipe, Post } from '@nestjs/common'
import { ApiParam, ApiResponse, ApiTags } from '@nestjs/swagger'
import { type OutputCompra } from '@/domain/dtos/module-estoque/compra-dtos'
import { CreateCompra, GetCompra } from '@/domain/protocols/module-estoque/compra'
import { CompraPresenter } from '@/presentation/presenters/compra.presenter'
import { CreateCompraRequestDto } from '@/presentation/dtos/compra/compra-request.dto'

@ApiTags('compras')
@Controller('compras')
export class CompraController {
  @Inject('CreateCompraUsecase')
  private readonly createCompra!: CreateCompra

  @Inject('GetCompraUsecase')
  private readonly getCompra!: GetCompra

  static CompraToResponse (output: OutputCompra): CompraPresenter {
    return new CompraPresenter(output)
  }

  // static SearchCompraToResponse (output: OutputPaginationCompra): CompraCollectionPresenter {
  //   return new CompraCollectionPresenter(output)
  // }

  @Post()
  @HttpCode(201)
  @ApiResponse({ status: 201, description: 'Compra criada', type: CompraPresenter })
  @ApiResponse({ status: 422, description: 'Corpo da requisição com dados inválidos' })
  @ApiResponse({ status: 500, description: 'Erro interno do servidor' })
  async create (@Body() dto: CreateCompraRequestDto): Promise<CompraPresenter> {
    const output = await this.createCompra.execute(dto)
    return CompraController.CompraToResponse(output)
  }

  @Get(':id')
  @HttpCode(200)
  @ApiParam({ name: 'id', type: Number, required: true, description: 'ID da compra' })
  @ApiResponse({ status: 200, description: 'Copmra encontrada', type: CompraPresenter })
  @ApiResponse({ status: 404, description: 'Compra não encontrada' })
  @ApiResponse({ status: 500, description: 'Erro interno do servidor' })
  async findById (@Param('id', ParseIntPipe) id: number): Promise<CompraPresenter> {
    const output = await this.getCompra.execute(id)
    return CompraController.CompraToResponse(output)
  }
}
