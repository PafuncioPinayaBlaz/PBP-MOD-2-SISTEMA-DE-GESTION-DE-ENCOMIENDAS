import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Envio } from './envio.entity';
import { Entrega } from './entrega.entity';
import { EstadoEnvio } from './estado-envio.entity';
import { CreateEnvioDto, UpdateEnvioDto, UpdateEstadoEnvioDto } from './envio.dto';

@Injectable()
export class EnviosService {
  constructor(
    @InjectRepository(Envio)
    private readonly envioRepo: Repository<Envio>,
    @InjectRepository(Entrega)
    private readonly entregaRepo: Repository<Entrega>,
    @InjectRepository(EstadoEnvio)
    private readonly estadoRepo: Repository<EstadoEnvio>,
  ) {}

  findAll(): Promise<Envio[]> {
    return this.envioRepo.find({
      relations: ['encomienda', 'sucursalOrigen', 'sucursalDestino', 'estado'],
    });
  }

  async findOne(id: number): Promise<Envio> {
    const envio = await this.envioRepo.findOne({
      where: { id },
      relations: ['encomienda', 'sucursalOrigen', 'sucursalDestino', 'estado', 'seguimientos', 'pagos'],
    });
    if (!envio) throw new NotFoundException(`Envío #${id} no encontrado`);
    return envio;
  }

  async create(dto: CreateEnvioDto): Promise<Envio> {
    const envio = this.envioRepo.create({
      fechaEnvio: dto.fechaEnvio ? new Date(dto.fechaEnvio) : new Date(),
      fechaEstimada: dto.fechaEstimada ? new Date(dto.fechaEstimada) : null,
      costo: dto.costo,
      encomienda: { id: dto.encomiendaId } as any,
      sucursalOrigen: { id: dto.sucursalOrigenId } as any,
      sucursalDestino: { id: dto.sucursalDestinoId } as any,
      estado: { id: dto.estadoId } as any,
    });
    return this.envioRepo.save(envio);
  }

  async update(id: number, dto: UpdateEnvioDto): Promise<Envio> {
    await this.findOne(id);
    const upd: any = { ...dto };
    if (dto.encomiendaId) upd.encomienda = { id: dto.encomiendaId };
    if (dto.sucursalOrigenId) upd.sucursalOrigen = { id: dto.sucursalOrigenId };
    if (dto.sucursalDestinoId) upd.sucursalDestino = { id: dto.sucursalDestinoId };
    if (dto.estadoId) upd.estado = { id: dto.estadoId };
    ['encomiendaId','sucursalOrigenId','sucursalDestinoId','estadoId'].forEach(k => delete upd[k]);
    await this.envioRepo.save({ id, ...upd });
    return this.findOne(id);
  }

  async cambiarEstado(id: number, dto: UpdateEstadoEnvioDto): Promise<Envio> {
    await this.findOne(id);
    await this.envioRepo.save({ id, estado: { id: dto.estadoId } });
    return this.findOne(id);
  }

  async remove(id: number): Promise<void> {
    await this.findOne(id);
    await this.envioRepo.delete(id);
  }

  findAllEstados(): Promise<EstadoEnvio[]> {
    return this.estadoRepo.find();
  }
}
