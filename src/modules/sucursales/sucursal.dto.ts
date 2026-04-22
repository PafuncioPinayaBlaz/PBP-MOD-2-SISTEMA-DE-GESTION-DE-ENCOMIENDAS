import { ApiProperty, ApiPropertyOptional, PartialType } from '@nestjs/swagger';
import { IsString, IsOptional } from 'class-validator';

export class CreateSucursalDto {
  @ApiProperty({ example: 'Sucursal Central' })
  @IsString()
  nombre: string;

  @ApiProperty({ example: 'Av. Siempre Viva 123' })
  @IsString()
  direccion: string;

  @ApiPropertyOptional({ example: 'La Paz' })
  @IsOptional()
  @IsString()
  ciudad?: string;

  @ApiPropertyOptional({ example: '2221111' })
  @IsOptional()
  @IsString()
  telefono?: string;
}

export class UpdateSucursalDto extends PartialType(CreateSucursalDto) {}
