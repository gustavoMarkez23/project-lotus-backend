import { IsIn, IsObject, IsOptional, IsNumber, IsPositive } from 'class-validator'
import { BadRequestException } from '@nestjs/common'
import { ApiPropertyOptional } from '@nestjs/swagger'
import { Transform, Type } from 'class-transformer'
import { type InputSearch, SortDirection } from '@/domain/dtos/module-common/shared-dtos'

export class SearchRequestDto implements InputSearch {
  @ApiPropertyOptional({ description: 'Página que será retornada (deve ser > 0)' })
  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  @IsPositive()
    page?: number

  @ApiPropertyOptional({ description: 'Quantidade de registros por página (deve ser > 0)' })
  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  @IsPositive()
    perPage?: number

  @ApiPropertyOptional({
    description: 'Coluna para ordenação, ex: "descricao" ou "createdAt"',
    example: 'createdAt'
  })
  @IsOptional()
    sort?: string

  @ApiPropertyOptional({
    description: 'Direção da ordenação',
    enum: ['asc', 'desc'],
    example: 'desc'
  })
  @IsOptional()
  @IsIn(['asc', 'desc'])
    sortDir?: SortDirection

  @ApiPropertyOptional({
    description: 'Joins permitidos (array de strings)',
    type: [String]
  })
  @IsOptional()
  @Transform(({ value }) => {
    if (Array.isArray(value)) return value
    if (typeof value === 'string') return value.split(',').map((v) => v.trim())
    return []
  })
    joins?: string[]

  @ApiPropertyOptional({
    description: 'Filtros para buscar os dados, no formato JSON',
    type: [Object]
  })
  @IsObject()
  @IsOptional()
  @Transform(({ value }) => {
    try {
      return JSON.parse(value)
    } catch (error) {
      throw new BadRequestException('Invalid JSON format for filters')
    }
  })
    filters?: Record<string, any>
}
