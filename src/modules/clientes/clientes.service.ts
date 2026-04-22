import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Cliente } from './cliente.entity';
import { ContactoCliente } from './contacto-cliente.entity';
import { CreateClienteDto, UpdateClienteDto } from './cliente.dto';

@Injectable()
export class ClientesService {
  constructor(
    @InjectRepository(Cliente)
    private readonly clienteRepo: Repository<Cliente>,
    @InjectRepository(ContactoCliente)
    private readonly contactoRepo: Repository<ContactoCliente>,
  ) {}

  findAll(): Promise<Cliente[]> {
    return this.clienteRepo.find({ relations: ['contactos', 'sucursales'] });
  }

  async findOne(id: number): Promise<Cliente> {
    const cliente = await this.clienteRepo.findOne({
      where: { id },
      relations: ['contactos', 'sucursales'],
    });
    if (!cliente) throw new NotFoundException(`Cliente #${id} no encontrado`);
    return cliente;
  }

  create(dto: CreateClienteDto): Promise<Cliente> {
    const cliente = this.clienteRepo.create(dto);
    return this.clienteRepo.save(cliente);
  }

  async update(id: number, dto: UpdateClienteDto): Promise<Cliente> {
    await this.findOne(id);
    await this.clienteRepo.update(id, dto);
    return this.findOne(id);
  }

  async remove(id: number): Promise<void> {
    await this.findOne(id);
    await this.clienteRepo.delete(id);
  }

  getContactos(clienteId: number): Promise<ContactoCliente[]> {
    return this.contactoRepo.find({ where: { cliente: { id: clienteId } } });
  }

  addContacto(clienteId: number, data: Partial<ContactoCliente>): Promise<ContactoCliente> {
    const contacto = this.contactoRepo.create({ ...data, cliente: { id: clienteId } as Cliente });
    return this.contactoRepo.save(contacto);
  }

  async removeContacto(id: number): Promise<void> {
    await this.contactoRepo.delete(id);
  }
}
