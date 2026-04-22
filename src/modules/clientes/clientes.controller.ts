import { Controller, Get, Post, Put, Delete, Param, Body, ParseIntPipe } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { ClientesService } from './clientes.service';
import { CreateClienteDto, UpdateClienteDto } from './cliente.dto';
import { ContactoCliente } from './contacto-cliente.entity';

@ApiTags('Clientes')
@Controller('clientes')
export class ClientesController {
  constructor(private readonly svc: ClientesService) {}

  @Get()
  @ApiOperation({ summary: 'Listar todos los clientes' })
  findAll() { return this.svc.findAll(); }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener cliente por ID' })
  findOne(@Param('id', ParseIntPipe) id: number) { return this.svc.findOne(id); }

  @Post()
  @ApiOperation({ summary: 'Crear nuevo cliente' })
  create(@Body() dto: CreateClienteDto) { return this.svc.create(dto); }

  @Put(':id')
  @ApiOperation({ summary: 'Actualizar cliente' })
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateClienteDto) {
    return this.svc.update(id, dto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Eliminar cliente' })
  remove(@Param('id', ParseIntPipe) id: number) { return this.svc.remove(id); }

  @Get(':id/contactos')
  @ApiOperation({ summary: 'Ver contactos del cliente' })
  getContactos(@Param('id', ParseIntPipe) id: number) { return this.svc.getContactos(id); }

  @Post(':id/contactos')
  @ApiOperation({ summary: 'Agregar contacto al cliente' })
  addContacto(@Param('id', ParseIntPipe) id: number, @Body() data: Partial<ContactoCliente>) {
    return this.svc.addContacto(id, data);
  }

  @Delete('contactos/:id')
  @ApiOperation({ summary: 'Eliminar contacto' })
  removeContacto(@Param('id', ParseIntPipe) id: number) { return this.svc.removeContacto(id); }
}
