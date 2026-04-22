import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Empleado } from './empleado.entity';
import { CreateEmpleadoDto, UpdateEmpleadoDto } from '../usuarios/usuario.dto';

@Injectable()
export class EmpleadosService {
  constructor(
    @InjectRepository(Empleado)
    private readonly empleadoRepo: Repository<Empleado>,
  ) {}

  findAll(): Promise<Empleado[]> {
    return this.empleadoRepo.find({ relations: ['sucursal'] });
  }

  async findOne(id: number): Promise<Empleado> {
    const e = await this.empleadoRepo.findOne({ where: { id }, relations: ['sucursal'] });
    if (!e) throw new NotFoundException(`Empleado #${id} no encontrado`);
    return e;
  }

  create(dto: CreateEmpleadoDto): Promise<Empleado> {
    const emp = this.empleadoRepo.create({
      nombre: dto.nombre,
      apellido: dto.apellido,
      cargo: dto.cargo,
      telefono: dto.telefono,
      sucursal: dto.sucursalId ? { id: dto.sucursalId } as any : null,
    });
    return this.empleadoRepo.save(emp);
  }

  async update(id: number, dto: UpdateEmpleadoDto): Promise<Empleado> {
    await this.findOne(id);
    const upd: any = { ...dto };
    if (dto.sucursalId) upd.sucursal = { id: dto.sucursalId };
    delete upd.sucursalId;
    await this.empleadoRepo.save({ id, ...upd });
    return this.findOne(id);
  }

  async remove(id: number): Promise<void> {
    await this.findOne(id);
    await this.empleadoRepo.delete(id);
  }
}
