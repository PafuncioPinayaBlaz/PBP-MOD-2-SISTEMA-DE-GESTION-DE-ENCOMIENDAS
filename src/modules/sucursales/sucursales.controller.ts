import { Controller, Get, Post, Put, Delete, Param, Body, ParseIntPipe } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { SucursalesService } from './sucursales.service';
import { CreateSucursalDto, UpdateSucursalDto } from './sucursal.dto';

@ApiTags('Sucursales')
@Controller('sucursales')
export class SucursalesController {
  constructor(private readonly svc: SucursalesService) {}

  @Get()
  @ApiOperation({ summary: 'Listar todas las sucursales' })
  findAll() { return this.svc.findAll(); }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener sucursal por ID' })
  findOne(@Param('id', ParseIntPipe) id: number) { return this.svc.findOne(id); }

  @Post()
  @ApiOperation({ summary: 'Crear nueva sucursal' })
  create(@Body() dto: CreateSucursalDto) { return this.svc.create(dto); }

  @Put(':id')
  @ApiOperation({ summary: 'Actualizar sucursal' })
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateSucursalDto) {
    return this.svc.update(id, dto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Eliminar sucursal' })
  remove(@Param('id', ParseIntPipe) id: number) { return this.svc.remove(id); }
}
