import { ApiProperty, ApiPropertyOptional, PartialType } from '@nestjs/swagger';
import { IsNumber, IsOptional, IsDateString } from 'class-validator';

export class CreateEnvioDto {
  @ApiProperty({ example: 1, description: 'ID de la encomienda' })
  @IsNumber()
  encomiendaId: number;

  @ApiProperty({ example: 1, description: 'ID de la sucursal origen' })
  @IsNumber()
  sucursalOrigenId: number;

  @ApiProperty({ example: 2, description: 'ID de la sucursal destino' })
  @IsNumber()
  sucursalDestinoId: number;

  @ApiPropertyOptional({ example: '2024-01-15T10:00:00Z' })
  @IsOptional()
  @IsDateString()
  fechaEnvio?: string;

  @ApiPropertyOptional({ example: '2024-01-17T10:00:00Z' })
  @IsOptional()
  @IsDateString()
  fechaEstimada?: string;

  @ApiPropertyOptional({ example: 50.00 })
  @IsOptional()
  @IsNumber()
  costo?: number;

  @ApiProperty({ example: 1, description: 'ID del estado del envío' })
  @IsNumber()
  estadoId: number;
}

export class UpdateEstadoEnvioDto {
  @ApiProperty({ example: 2, description: 'Nuevo ID de estado' })
  @IsNumber()
  estadoId: number;
}

export class UpdateEnvioDto extends PartialType(CreateEnvioDto) {}
