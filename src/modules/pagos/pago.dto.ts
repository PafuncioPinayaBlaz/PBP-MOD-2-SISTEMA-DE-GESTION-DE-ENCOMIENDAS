import { ApiProperty, ApiPropertyOptional, PartialType } from '@nestjs/swagger';
import { IsNumber, IsOptional, IsString } from 'class-validator';

export class CreatePagoDto {
  @ApiProperty({ example: 1, description: 'ID del envío' })
  @IsNumber()
  envioId: number;

  @ApiProperty({ example: 50.00 })
  @IsNumber()
  monto: number;

  @ApiProperty({ example: 'Efectivo', description: 'Efectivo | QR | Tarjeta' })
  @IsString()
  metodo: string;
}

export class UpdatePagoDto extends PartialType(CreatePagoDto) {}

export class CreateFacturaDto {
  @ApiProperty({ example: 1, description: 'ID del pago' })
  @IsNumber()
  pagoId: number;

  @ApiProperty({ example: 'F001' })
  @IsString()
  numeroFactura: string;

  @ApiPropertyOptional({ example: '1234567' })
  @IsOptional()
  @IsString()
  nit?: string;

  @ApiPropertyOptional({ example: 'Juan Perez SRL' })
  @IsOptional()
  @IsString()
  razonSocial?: string;
}

export class UpdateFacturaDto extends PartialType(CreateFacturaDto) {}
