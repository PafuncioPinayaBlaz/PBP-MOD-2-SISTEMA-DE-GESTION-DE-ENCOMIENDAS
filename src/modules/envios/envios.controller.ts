import { Controller, Get, Post, Put, Delete, Param, Body, ParseIntPipe } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { EnviosService } from './envios.service';
import { CreateEnvioDto, UpdateEnvioDto, UpdateEstadoEnvioDto } from './envio.dto';

@ApiTags('Envios')
@Controller('envios')
export class EnviosController {
  constructor(private readonly svc: EnviosService) {}

  @Get()
  @ApiOperation({ summary: 'Listar todos los envíos' })
  findAll() { return this.svc.findAll(); }

  @Get('estados')
  @ApiOperation({ summary: 'Listar estados de envío disponibles' })
  findAllEstados() { return this.svc.findAllEstados(); }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener envío por ID' })
  findOne(@Param('id', ParseIntPipe) id: number) { return this.svc.findOne(id); }

  @Post()
  @ApiOperation({ summary: 'Generar envío a partir de una encomienda' })
  create(@Body() dto: CreateEnvioDto) { return this.svc.create(dto); }

  @Put(':id')
  @ApiOperation({ summary: 'Actualizar datos del envío' })
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateEnvioDto) {
    return this.svc.update(id, dto);
  }

  @Put(':id/estado')
  @ApiOperation({ summary: 'Cambiar estado del envío' })
  cambiarEstado(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateEstadoEnvioDto) {
    return this.svc.cambiarEstado(id, dto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Eliminar envío' })
  remove(@Param('id', ParseIntPipe) id: number) { return this.svc.remove(id); }
}
