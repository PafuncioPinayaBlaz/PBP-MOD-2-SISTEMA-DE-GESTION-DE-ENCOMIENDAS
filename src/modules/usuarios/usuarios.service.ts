import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Usuario } from './usuario.entity';
import { CreateUsuarioDto, UpdateUsuarioDto } from './usuario.dto';

@Injectable()
export class UsuariosService {
  constructor(
    @InjectRepository(Usuario)
    private readonly usuarioRepo: Repository<Usuario>,
  ) {}

  findAll(): Promise<Usuario[]> {
    return this.usuarioRepo.find();
  }

  async findOne(id: number): Promise<Usuario> {
    const u = await this.usuarioRepo.findOne({ where: { id } });
    if (!u) throw new NotFoundException(`Usuario #${id} no encontrado`);
    return u;
  }

  create(dto: CreateUsuarioDto): Promise<Usuario> {
    const u = this.usuarioRepo.create(dto);
    return this.usuarioRepo.save(u);
  }

  async update(id: number, dto: UpdateUsuarioDto): Promise<Usuario> {
    await this.findOne(id);
    await this.usuarioRepo.update(id, dto);
    return this.findOne(id);
  }

  async remove(id: number): Promise<void> {
    await this.findOne(id);
    await this.usuarioRepo.delete(id);
  }
}
