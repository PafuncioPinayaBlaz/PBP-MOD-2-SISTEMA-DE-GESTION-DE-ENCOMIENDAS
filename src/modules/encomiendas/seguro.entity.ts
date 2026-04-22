import { Entity, PrimaryGeneratedColumn, Column, OneToOne, JoinColumn } from 'typeorm';
import { Encomienda } from './encomienda.entity';

@Entity('seguro')
export class Seguro {
  @PrimaryGeneratedColumn()
  id: number;

  @OneToOne(() => Encomienda, (e) => e.seguro)
  @JoinColumn({ name: 'encomienda_id' })
  encomienda: Encomienda;

  @Column({ type: 'decimal', precision: 10, scale: 2, nullable: true })
  monto: number;

  @Column({ type: 'text', nullable: true })
  descripcion: string;
}
