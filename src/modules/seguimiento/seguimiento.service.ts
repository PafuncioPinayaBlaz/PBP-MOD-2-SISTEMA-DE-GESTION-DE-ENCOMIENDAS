import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Seguimiento } from './seguimiento.entity';
import { CreateSeguimientoDto, UpdateSeguimientoDto } from './seguimiento.dto';

@Injectable()
export class SeguimientoService {
  constructor(
    @InjectRepository(Seguimiento)
    private readonly seguimientoRepo: Repository<Seguimiento>,
  ) {}

  findAll(): Promise<Seguimiento[]> {
    return this.seguimientoRepo.find({ relations: ['envio', 'estado'] });
  }

  async findOne(id: number): Promise<Seguimiento> {
    const s = await this.seguimientoRepo.findOne({
      where: { id },
      relations: ['envio', 'estado'],
    });
    if (!s) throw new NotFoundException(`Seguimiento #${id} no encontrado`);
    return s;
  }

  getHistorialByEnvio(envioId: number): Promise<Seguimiento[]> {
    return this.seguimientoRepo.find({
      where: { envio: { id: envioId } },
      relations: ['estado'],
      order: { fecha: 'ASC' },
    });
  }

  create(dto: CreateSeguimientoDto): Promise<Seguimiento> {
    const seg = this.seguimientoRepo.create({
      ubicacion: dto.ubicacion,
      observaciones: dto.observaciones,
      envio: { id: dto.envioId } as any,
      estado: { id: dto.estadoId } as any,
    });
    return this.seguimientoRepo.save(seg);
  }

  async update(id: number, dto: UpdateSeguimientoDto): Promise<Seguimiento> {
    await this.findOne(id);
    const upd: any = { ...dto };
    if (dto.envioId) upd.envio = { id: dto.envioId };
    if (dto.estadoId) upd.estado = { id: dto.estadoId };
    delete upd.envioId; delete upd.estadoId;
    await this.seguimientoRepo.save({ id, ...upd });
    return this.findOne(id);
  }

  async remove(id: number): Promise<void> {
    await this.findOne(id);
    await this.seguimientoRepo.delete(id);
  }
}
