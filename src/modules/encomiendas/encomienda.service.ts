import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Encomienda } from './encomienda.entity';
import { Seguro } from './seguro.entity';
import { CreateEncomiendaDto, UpdateEncomiendaDto, CreateSeguroDto } from './encomienda.dto';

@Injectable()
export class EncomiendaService {
  constructor(
    @InjectRepository(Encomienda)
    private readonly encomiendaRepo: Repository<Encomienda>,
    @InjectRepository(Seguro)
    private readonly seguroRepo: Repository<Seguro>,
  ) {}

  findAll(): Promise<Encomienda[]> {
    return this.encomiendaRepo.find({
      relations: ['remitente', 'destinatario', 'detalles', 'seguro'],
    });
  }

  async findOne(id: number): Promise<Encomienda> {
    const e = await this.encomiendaRepo.findOne({
      where: { id },
      relations: ['remitente', 'destinatario', 'detalles', 'seguro', 'envio'],
    });
    if (!e) throw new NotFoundException(`Encomienda #${id} no encontrada`);
    return e;
  }

  async create(dto: CreateEncomiendaDto): Promise<Encomienda> {
    const encomienda = this.encomiendaRepo.create({
      codigo: dto.codigo,
      descripcion: dto.descripcion,
      peso: dto.peso,
      volumen: dto.volumen,
      valorDeclarado: dto.valorDeclarado,
      remitente: { id: dto.remitenteId } as any,
      destinatario: { id: dto.destinatarioId } as any,
    });
    return this.encomiendaRepo.save(encomienda);
  }

  async update(id: number, dto: UpdateEncomiendaDto): Promise<Encomienda> {
    await this.findOne(id);
    const upd: any = { ...dto };
    if (dto.remitenteId) upd.remitente = { id: dto.remitenteId };
    if (dto.destinatarioId) upd.destinatario = { id: dto.destinatarioId };
    delete upd.remitenteId;
    delete upd.destinatarioId;
    await this.encomiendaRepo.save({ id, ...upd });
    return this.findOne(id);
  }

  async remove(id: number): Promise<void> {
    await this.findOne(id);
    await this.encomiendaRepo.delete(id);
  }

  async addSeguro(dto: CreateSeguroDto): Promise<Seguro> {
    const seguro = this.seguroRepo.create({
      monto: dto.monto,
      descripcion: dto.descripcion,
      encomienda: { id: dto.encomiendaId } as any,
    });
    return this.seguroRepo.save(seguro);
  }

  findSeguro(encomiendaId: number): Promise<Seguro> {
    return this.seguroRepo.findOne({ where: { encomienda: { id: encomiendaId } } });
  }
}
