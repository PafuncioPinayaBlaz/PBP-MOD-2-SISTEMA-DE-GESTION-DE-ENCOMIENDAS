import { ApiProperty, ApiPropertyOptional, PartialType } from '@nestjs/swagger';
import { IsString, IsOptional, IsBoolean, IsNumber } from 'class-validator';

export class CreateUsuarioDto {
  @ApiProperty({ example: 'operador5' })
  @IsString()
  nombreUsuario: string;

  @ApiProperty({ example: 'password123' })
  @IsString()
  password: string;

  @ApiPropertyOptional({ example: 'operador', description: 'admin | operador' })
  @IsOptional()
  @IsString()
  rol?: string;
}

export class UpdateUsuarioDto extends PartialType(CreateUsuarioDto) {
  @ApiPropertyOptional({ example: true })
  @IsOptional()
  @IsBoolean()
  estado?: boolean;
}

export class CreateEmpleadoDto {
  @ApiPropertyOptional({ example: 'Luis' })
  @IsOptional()
  @IsString()
  nombre?: string;

  @ApiPropertyOptional({ example: 'Gomez' })
  @IsOptional()
  @IsString()
  apellido?: string;

  @ApiPropertyOptional({ example: 'Cajero' })
  @IsOptional()
  @IsString()
  cargo?: string;

  @ApiPropertyOptional({ example: '77788888' })
  @IsOptional()
  @IsString()
  telefono?: string;

  @ApiPropertyOptional({ example: 1, description: 'ID de la sucursal' })
  @IsOptional()
  @IsNumber()
  sucursalId?: number;
}

export class UpdateEmpleadoDto extends PartialType(CreateEmpleadoDto) {}
