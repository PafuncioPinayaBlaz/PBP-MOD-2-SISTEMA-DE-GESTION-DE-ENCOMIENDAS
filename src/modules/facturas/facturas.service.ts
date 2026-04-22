import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Factura } from './factura.entity';
import { CreateFacturaDto, UpdateFacturaDto } from '../pagos/pago.dto';

@Injectable()
export class FacturasService {
  constructor(
    @InjectRepository(Factura)
    private readonly facturaRepo: Repository<Factura>,
  ) {}

  findAll(): Promise<Factura[]> {
    return this.facturaRepo.find({ relations: ['pago'] });
  }

  async findOne(id: number): Promise<Factura> {
    const f = await this.facturaRepo.findOne({ where: { id }, relations: ['pago'] });
    if (!f) throw new NotFoundException(`Factura #${id} no encontrada`);
    return f;
  }

  create(dto: CreateFacturaDto): Promise<Factura> {
    const factura = this.facturaRepo.create({
      numeroFactura: dto.numeroFactura,
      nit: dto.nit,
      razonSocial: dto.razonSocial,
      pago: { id: dto.pagoId } as any,
    });
    return this.facturaRepo.save(factura);
  }

  async update(id: number, dto: UpdateFacturaDto): Promise<Factura> {
    await this.findOne(id);
    const upd: any = { ...dto };
    if (dto.pagoId) upd.pago = { id: dto.pagoId };
    delete upd.pagoId;
    await this.facturaRepo.save({ id, ...upd });
    return this.findOne(id);
  }

  async remove(id: number): Promise<void> {
    await this.findOne(id);
    await this.facturaRepo.delete(id);
  }
}
