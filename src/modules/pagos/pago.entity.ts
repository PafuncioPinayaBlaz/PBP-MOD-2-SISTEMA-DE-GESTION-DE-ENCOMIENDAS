import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, OneToOne, CreateDateColumn, JoinColumn } from 'typeorm';
import { Envio } from '../envios/envio.entity';
import { Factura } from '../facturas/factura.entity';

@Entity('pago')
export class Pago {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => Envio, (e) => e.pagos)
  @JoinColumn({ name: 'envio_id' })
  envio: Envio;

  @Column({ type: 'decimal', precision: 10, scale: 2, nullable: true })
  monto: number;

  @Column({ length: 50, nullable: true })
  metodo: string;

  @CreateDateColumn()
  fecha: Date;

  @OneToOne(() => Factura, (f) => f.pago)
  factura: Factura;
}
