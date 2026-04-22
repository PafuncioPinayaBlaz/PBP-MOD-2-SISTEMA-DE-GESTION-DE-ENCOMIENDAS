import { ApiProperty, ApiPropertyOptional, PartialType } from '@nestjs/swagger';
import { IsString, IsOptional, IsNumber } from 'class-validator';

export class CreateEncomiendaDto {
  @ApiProperty({ example: 'ENC-2024-001' })
  @IsString()
  codigo: string;

  @ApiProperty({ example: 1, description: 'ID del cliente remitente' })
  @IsNumber()
  remitenteId: number;

  @ApiProperty({ example: 2, description: 'ID del cliente destinatario' })
  @IsNumber()
  destinatarioId: number;

  @ApiPropertyOptional({ example: 'Ropa y accesorios' })
  @IsOptional()
  @IsString()
  descripcion?: string;

  @ApiPropertyOptional({ example: 5.5 })
  @IsOptional()
  @IsNumber()
  peso?: number;

  @ApiPropertyOptional({ example: 0.3 })
  @IsOptional()
  @IsNumber()
  volumen?: number;

  @ApiPropertyOptional({ example: 200 })
  @IsOptional()
  @IsNumber()
  valorDeclarado?: number;
}

export class CreateSeguroDto {
  @ApiProperty({ example: 1, description: 'ID de la encomienda' })
  @IsNumber()
  encomiendaId: number;

  @ApiProperty({ example: 20.00 })
  @IsNumber()
  monto: number;

  @ApiPropertyOptional({ example: 'Seguro básico contra daños' })
  @IsOptional()
  @IsString()
  descripcion?: string;
}

export class UpdateEncomiendaDto extends PartialType(CreateEncomiendaDto) {}
