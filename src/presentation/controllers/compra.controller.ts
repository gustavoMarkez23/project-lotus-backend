import { Body, Controller, Delete, Get, HttpCode, Inject, Param, ParseIntPipe, Patch, Post, Put } from '@nestjs/common'
import { ApiParam, ApiResponse, ApiTags } from '@nestjs/swagger'
import { type OutputCompra } from '@/domain/dtos/module-estoque/compra-dtos'
import { AddItemCompra, CancelCompra, CreateCompra, FinishCompra, GetCompra, RemoveItemCompra, UpdateItemCompra } from '@/domain/protocols/module-estoque/compra'
import { CompraPresenter } from '@/presentation/presenters/compra.presenter'
import { CancelCompraRequestDto, CreateCompraRequestDto, FinishCompraRequestDto, UpdateCompraRequestDto } from '@/presentation/dtos/compra/compra-request.dto'
import { UpdateCompra } from '@/domain/protocols/module-estoque/compra/update-compra'
import { CreateCompraItemsRequestDto, UpdateCompraItemRequestDto } from '@/presentation/dtos/compra/compra-item-request.dto'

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

  @Inject('UpdateItemCompraUsecase')
  private readonly updateItemCompra!: UpdateItemCompra

  @Inject('RemoveItemCompraUsecase')
  private readonly removeItemCompra!: RemoveItemCompra

  @Inject('FinishCompraUsecase')
  private readonly finishCompra!: FinishCompra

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

  @Post(':id/finish')
  @HttpCode(200)
  @ApiParam({ name: 'id', type: Number, required: true, description: 'ID da compra a ser finalizada' })
  @ApiResponse({ status: 200, description: 'Compra finalizada', type: CompraPresenter })
  @ApiResponse({ status: 404, description: 'Compra não encontrada' })
  @ApiResponse({ status: 400, description: 'A compra não pode ser finalizada no estado atual' })
  @ApiResponse({ status: 500, description: 'Erro interno do servidor' })
  async finish (
    @Param('id', ParseIntPipe) id: number,
      @Body() dto: FinishCompraRequestDto
  ): Promise<CompraPresenter> {
    const output = await this.finishCompra.execute({
      idCompra: id,
      idLocalEstoque: dto.idLocalEstoque
    })
    return CompraController.CompraToResponse(output)
  }

  @Post(':id/cancel')
  @HttpCode(200)
  @ApiParam({ name: 'id', type: Number, required: true, description: 'ID da compra a ser cancelada' })
  @ApiResponse({ status: 200, description: 'Compra cancelada com sucesso', type: CompraPresenter })
  @ApiResponse({ status: 404, description: 'Compra não encontrada' })
  @ApiResponse({ status: 400, description: 'Compra não pode ser cancelada no estado atual' })
  @ApiResponse({ status: 500, description: 'Erro interno do servidor' })
  async cancel (@Param('id', ParseIntPipe) id: number, @Body() dto: CancelCompraRequestDto): Promise<CompraPresenter> {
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
  async update (@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateCompraRequestDto): Promise<CompraPresenter> {
    const output = await this.updateCompra.execute({
      ...dto,
      id
    })
    return CompraController.CompraToResponse(output)
  }

  @Post(':id/itens')
  @HttpCode(201)
  @ApiParam({ name: 'id', description: 'ID da compra', type: Number })
  @ApiResponse({ status: 201, description: 'Item adicionado à compra', type: CompraPresenter })
  @ApiResponse({ status: 404, description: 'Compra não encontrada' })
  @ApiResponse({ status: 422, description: 'Dados inválidos enviados' })
  @ApiResponse({ status: 500, description: 'Erro interno do servidor' })
  async addItem (@Param('id', ParseIntPipe) id: number, @Body() dto: CreateCompraItemsRequestDto): Promise<CompraPresenter> {
    const output = await this.addItemCompra.execute({
      idCompra: id,
      itens: dto.itens
    })
    return CompraController.CompraToResponse(output)
  }

  @Put(':id/itens/:iditem')
  @HttpCode(200)
  @ApiParam({ name: 'id', description: 'ID da compra', type: Number })
  @ApiParam({ name: 'iditem', description: 'ID do item da compra', type: Number })
  @ApiResponse({ status: 200, description: 'Item da compra atualizado', type: CompraPresenter })
  @ApiResponse({ status: 404, description: 'Compra não encontrada' })
  @ApiResponse({ status: 422, description: 'Dados inválidos enviados' })
  @ApiResponse({ status: 500, description: 'Erro interno do servidor' })
  async updateItem (
    @Param('id', ParseIntPipe) idCompra: number,
      @Param('iditem', ParseIntPipe) idItem: number,
      @Body() dto: UpdateCompraItemRequestDto
  ): Promise<CompraPresenter> {
    const output = await this.updateItemCompra.execute({
      idCompra,
      item: {
        idItem,
        quantidade: dto.quantidade,
        valorUnitario: dto.valorUnitario
      }
    })
    return CompraController.CompraToResponse(output)
  }

  @Delete(':id/itens/:iditem')
  @HttpCode(204)
  @ApiParam({ name: 'id', description: 'ID da compra', type: Number })
  @ApiParam({ name: 'iditem', description: 'ID do item da compra', type: Number })
  @ApiResponse({ status: 204, description: 'Item removido com sucesso' })
  @ApiResponse({ status: 404, description: 'Compra ou item não encontrado' })
  @ApiResponse({ status: 400, description: 'Item não pode ser removido no estado atual da compra' })
  @ApiResponse({ status: 500, description: 'Erro interno do servidor' })
  async removeItem (
    @Param('id', ParseIntPipe) idCompra: number,
      @Param('iditem', ParseIntPipe) idItem: number
  ): Promise<void> {
    await this.removeItemCompra.execute({ idCompra, idItem })
  }
}
