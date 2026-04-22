import { Controller, Get, Post, Put, Delete, Param, Body, ParseIntPipe } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { EncomiendaService } from './encomienda.service';
import { CreateEncomiendaDto, UpdateEncomiendaDto, CreateSeguroDto } from './encomienda.dto';

@ApiTags('Encomiendas')
@Controller('encomiendas')
export class EncomiendaController {
  constructor(private readonly svc: EncomiendaService) {}

  @Get()
  @ApiOperation({ summary: 'Listar todas las encomiendas' })
  findAll() { return this.svc.findAll(); }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener encomienda por ID' })
  findOne(@Param('id', ParseIntPipe) id: number) { return this.svc.findOne(id); }

  @Post()
  @ApiOperation({ summary: 'Registrar nueva encomienda con remitente y destinatario' })
  create(@Body() dto: CreateEncomiendaDto) { return this.svc.create(dto); }

  @Put(':id')
  @ApiOperation({ summary: 'Actualizar encomienda' })
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateEncomiendaDto) {
    return this.svc.update(id, dto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Eliminar encomienda' })
  remove(@Param('id', ParseIntPipe) id: number) { return this.svc.remove(id); }

  @Post('seguro')
  @ApiOperation({ summary: 'Registrar seguro opcional para encomienda' })
  addSeguro(@Body() dto: CreateSeguroDto) { return this.svc.addSeguro(dto); }

  @Get(':id/seguro')
  @ApiOperation({ summary: 'Ver seguro de encomienda' })
  getSeguro(@Param('id', ParseIntPipe) id: number) { return this.svc.findSeguro(id); }
}
