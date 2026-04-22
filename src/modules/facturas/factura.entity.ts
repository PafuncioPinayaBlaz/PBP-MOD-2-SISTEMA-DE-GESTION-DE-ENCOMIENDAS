import { Entity, PrimaryGeneratedColumn, Column, OneToOne, CreateDateColumn, JoinColumn } from 'typeorm';
import { Pago } from '../pagos/pago.entity';

@Entity('factura')
export class Factura {
  @PrimaryGeneratedColumn()
  id: number;

  @OneToOne(() => Pago, (p) => p.factura)
  @JoinColumn({ name: 'pago_id' })
  pago: Pago;

  @Column({ name: 'numero_factura', length: 50, nullable: true })
  numeroFactura: string;

  @Column({ length: 20, nullable: true })
  nit: string;

  @Column({ name: 'razon_social', length: 150, nullable: true })
  razonSocial: string;

  @CreateDateColumn()
  fecha: Date;
}
