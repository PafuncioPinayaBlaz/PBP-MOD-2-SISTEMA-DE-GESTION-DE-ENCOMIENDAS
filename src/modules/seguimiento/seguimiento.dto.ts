import { ApiProperty, ApiPropertyOptional, PartialType } from '@nestjs/swagger';
import { IsNumber, IsOptional, IsString } from 'class-validator';

export class CreateSeguimientoDto {
  @ApiProperty({ example: 1, description: 'ID del envío' })
  @IsNumber()
  envioId: number;

  @ApiProperty({ example: 2, description: 'ID del estado' })
  @IsNumber()
  estadoId: number;

  @ApiPropertyOptional({ example: 'La Paz - Terminal' })
  @IsOptional()
  @IsString()
  ubicacion?: string;

  @ApiPropertyOptional({ example: 'Paquete recibido en bodega' })
  @IsOptional()
  @IsString()
  observaciones?: string;
}

export class UpdateSeguimientoDto extends PartialType(CreateSeguimientoDto) {}
