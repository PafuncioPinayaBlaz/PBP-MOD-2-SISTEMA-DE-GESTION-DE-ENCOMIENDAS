import { Controller, Get, Post, Put, Delete, Param, Body, ParseIntPipe } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { FacturasService } from './facturas.service';
import { CreateFacturaDto, UpdateFacturaDto } from '../pagos/pago.dto';

@ApiTags('Facturas')
@Controller('facturas')
export class FacturasController {
  constructor(private readonly svc: FacturasService) {}

  @Get()
  @ApiOperation({ summary: 'Listar todas las facturas' })
  findAll() { return this.svc.findAll(); }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener factura por ID' })
  findOne(@Param('id', ParseIntPipe) id: number) { return this.svc.findOne(id); }

  @Post()
  @ApiOperation({ summary: 'Generar factura a partir de un pago' })
  create(@Body() dto: CreateFacturaDto) { return this.svc.create(dto); }

  @Put(':id')
  @ApiOperation({ summary: 'Actualizar factura' })
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateFacturaDto) {
    return this.svc.update(id, dto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Eliminar factura' })
  remove(@Param('id', ParseIntPipe) id: number) { return this.svc.remove(id); }
}
