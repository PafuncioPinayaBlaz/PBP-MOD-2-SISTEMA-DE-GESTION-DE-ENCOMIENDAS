import { Controller, Get, Post, Put, Delete, Param, Body, ParseIntPipe } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { PagosService } from './pagos.service';
import { CreatePagoDto, UpdatePagoDto } from './pago.dto';

@ApiTags('Pagos')
@Controller('pagos')
export class PagosController {
  constructor(private readonly svc: PagosService) {}

  @Get()
  @ApiOperation({ summary: 'Listar todos los pagos' })
  findAll() { return this.svc.findAll(); }

  @Get('total-ingresos')
  @ApiOperation({ summary: 'Obtener total de ingresos' })
  getTotalIngresos() { return this.svc.getTotalIngresos(); }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener pago por ID' })
  findOne(@Param('id', ParseIntPipe) id: number) { return this.svc.findOne(id); }

  @Post()
  @ApiOperation({ summary: 'Registrar pago asociado a un envío' })
  create(@Body() dto: CreatePagoDto) { return this.svc.create(dto); }

  @Put(':id')
  @ApiOperation({ summary: 'Actualizar pago' })
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdatePagoDto) {
    return this.svc.update(id, dto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Eliminar pago' })
  remove(@Param('id', ParseIntPipe) id: number) { return this.svc.remove(id); }
}
