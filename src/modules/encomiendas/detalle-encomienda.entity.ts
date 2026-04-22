import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { Encomienda } from './encomienda.entity';
import { TipoPaquete } from './tipo-paquete.entity';

@Entity('detalle_encomienda')
export class DetalleEncomienda {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => Encomienda, (e) => e.detalles)
  @JoinColumn({ name: 'encomienda_id' })
  encomienda: Encomienda;

  @ManyToOne(() => TipoPaquete, (t) => t.detalles)
  @JoinColumn({ name: 'tipo_id' })
  tipo: TipoPaquete;

  @Column({ nullable: true })
  cantidad: number;

  @Column({ type: 'text', nullable: true })
  observaciones: string;
}
