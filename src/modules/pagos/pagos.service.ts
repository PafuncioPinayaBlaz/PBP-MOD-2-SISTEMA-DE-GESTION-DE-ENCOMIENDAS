import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Pago } from './pago.entity';
import { CreatePagoDto, UpdatePagoDto } from './pago.dto';

@Injectable()
export class PagosService {
  constructor(
    @InjectRepository(Pago)
    private readonly pagoRepo: Repository<Pago>,
  ) {}

  findAll(): Promise<Pago[]> {
    return this.pagoRepo.find({ relations: ['envio', 'factura'] });
  }

  async findOne(id: number): Promise<Pago> {
    const p = await this.pagoRepo.findOne({
      where: { id },
      relations: ['envio', 'factura'],
    });
    if (!p) throw new NotFoundException(`Pago #${id} no encontrado`);
    return p;
  }

  create(dto: CreatePagoDto): Promise<Pago> {
    const pago = this.pagoRepo.create({
      monto: dto.monto,
      metodo: dto.metodo,
      envio: { id: dto.envioId } as any,
    });
    return this.pagoRepo.save(pago);
  }

  async update(id: number, dto: UpdatePagoDto): Promise<Pago> {
    await this.findOne(id);
    const upd: any = { ...dto };
    if (dto.envioId) upd.envio = { id: dto.envioId };
    delete upd.envioId;
    await this.pagoRepo.save({ id, ...upd });
    return this.findOne(id);
  }

  async remove(id: number): Promise<void> {
    await this.findOne(id);
    await this.pagoRepo.delete(id);
  }

  async getTotalIngresos(): Promise<number> {
    const result = await this.pagoRepo
      .createQueryBuilder('pago')
      .select('SUM(pago.monto)', 'total')
      .getRawOne();
    return parseFloat(result.total) || 0;
  }
}
