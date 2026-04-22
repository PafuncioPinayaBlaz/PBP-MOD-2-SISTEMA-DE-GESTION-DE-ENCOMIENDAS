import { Controller, Get, Post, Put, Delete, Param, Body, ParseIntPipe } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { SeguimientoService } from './seguimiento.service';
import { CreateSeguimientoDto, UpdateSeguimientoDto } from './seguimiento.dto';

@ApiTags('Seguimiento')
@Controller('seguimiento')
export class SeguimientoController {
  constructor(private readonly svc: SeguimientoService) {}

  @Get()
  @ApiOperation({ summary: 'Listar todos los registros de seguimiento' })
  findAll() { return this.svc.findAll(); }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener seguimiento por ID' })
  findOne(@Param('id', ParseIntPipe) id: number) { return this.svc.findOne(id); }

  @Get('envio/:envioId/historial')
  @ApiOperation({ summary: 'Consultar historial de seguimiento de un envío' })
  getHistorial(@Param('envioId', ParseIntPipe) envioId: number) {
    return this.svc.getHistorialByEnvio(envioId);
  }

  @Post()
  @ApiOperation({ summary: 'Registrar cambio de estado en seguimiento' })
  create(@Body() dto: CreateSeguimientoDto) { return this.svc.create(dto); }

  @Put(':id')
  @ApiOperation({ summary: 'Actualizar seguimiento' })
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateSeguimientoDto) {
    return this.svc.update(id, dto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Eliminar seguimiento' })
  remove(@Param('id', ParseIntPipe) id: number) { return this.svc.remove(id); }
}
