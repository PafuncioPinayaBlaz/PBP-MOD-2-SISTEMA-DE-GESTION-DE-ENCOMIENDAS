import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Sucursal } from './sucursal.entity';
import { CreateSucursalDto, UpdateSucursalDto } from './sucursal.dto';

@Injectable()
export class SucursalesService {
  constructor(
    @InjectRepository(Sucursal)
    private readonly sucursalRepo: Repository<Sucursal>,
  ) {}

  findAll(): Promise<Sucursal[]> {
    return this.sucursalRepo.find({ relations: ['empleados'] });
  }

  async findOne(id: number): Promise<Sucursal> {
    const sucursal = await this.sucursalRepo.findOne({ where: { id }, relations: ['empleados'] });
    if (!sucursal) throw new NotFoundException(`Sucursal #${id} no encontrada`);
    return sucursal;
  }

  create(dto: CreateSucursalDto): Promise<Sucursal> {
    const s = this.sucursalRepo.create(dto);
    return this.sucursalRepo.save(s);
  }

  async update(id: number, dto: UpdateSucursalDto): Promise<Sucursal> {
    await this.findOne(id);
    await this.sucursalRepo.update(id, dto);
    return this.findOne(id);
  }

  async remove(id: number): Promise<void> {
    await this.findOne(id);
    await this.sucursalRepo.delete(id);
  }
}
