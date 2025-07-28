import { Body, Controller, Get, HttpCode, Inject, Param, ParseIntPipe, Patch, Post } from '@nestjs/common'
import { ApiParam, ApiResponse, ApiTags } from '@nestjs/swagger'
import { type OutputCompra } from '@/domain/dtos/module-estoque/compra-dtos'
import { AddItemCompra, CancelCompra, CreateCompra, GetCompra } from '@/domain/protocols/module-estoque/compra'
import { CompraPresenter } from '@/presentation/presenters/compra.presenter'
import { CancelCompraRequestDto, CreateCompraRequestDto, UpdateCompraRequestDto } from '@/presentation/dtos/compra/compra-request.dto'
import { UpdateCompra } from '@/domain/protocols/module-estoque/compra/update-compra'
import { CreateCompraItemsRequestDto } from '@/presentation/dtos/compra/compra-item-request.dto'

@ApiTags('compras')
@Controller('compras')
export class CompraController {
  @Inject('CreateCompraUsecase')
  private readonly createCompra!: CreateCompra

  @Inject('GetCompraUsecase')
  private readonly getCompra!: GetCompra

  @Inject('CancelCompraUsecase')
  private readonly cancelCompra!: CancelCompra

  @Inject('UpdateCompraUsecase')
  private readonly updateCompra!: UpdateCompra

  @Inject('AddItemCompraUsecase')
  private readonly addItemCompra!: AddItemCompra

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

  @Post(':id/cancel')
  @HttpCode(200)
  @ApiParam({ name: 'id', type: Number, required: true, description: 'ID da compra a ser cancelada' })
  @ApiResponse({ status: 200, description: 'Compra cancelada com sucesso', type: CompraPresenter })
  @ApiResponse({ status: 404, description: 'Compra não encontrada' })
  @ApiResponse({ status: 400, description: 'Compra não pode ser cancelada no estado atual' })
  @ApiResponse({ status: 500, description: 'Erro interno do servidor' })
  async cancel (
    @Param('id', ParseIntPipe) id: number,
      @Body() dto: CancelCompraRequestDto
  ): Promise<CompraPresenter> {
    const output = await this.cancelCompra.execute({
      idCompra: id,
      motivoCancelamento: dto.motivoCancelamento
    })
    return CompraController.CompraToResponse(output)
  }

  @Patch(':id')
  @HttpCode(200)
  @ApiParam({ name: 'id', type: Number, description: 'ID da compra a ser atualizada' })
  @ApiResponse({ status: 200, description: 'Compra atualizada', type: CompraPresenter })
  @ApiResponse({ status: 404, description: 'Compra não encontrada' })
  @ApiResponse({ status: 422, description: 'Dados inválidos enviados' })
  @ApiResponse({ status: 500, description: 'Erro interno do servidor' })
  async update (
    @Param('id', ParseIntPipe) id: number,
      @Body() dto: UpdateCompraRequestDto
  ): Promise<CompraPresenter> {
    const output = await this.updateCompra.execute({
      ...dto,
      id
    })
    return CompraController.CompraToResponse(output)
  }

  @Post(':id/itens')
  @HttpCode(200)
  @ApiParam({ name: 'id', type: Number })
  @ApiResponse({ status: 200, description: 'Item adicionado à compra', type: CompraPresenter })
  async addItem (
    @Param('id', ParseIntPipe) id: number,
      @Body() dto: CreateCompraItemsRequestDto
  ): Promise<CompraPresenter> {
    const output = await this.addItemCompra.execute({
      idCompra: id,
      itens: dto.itens
    })
    return CompraController.CompraToResponse(output)
  }
}
