import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, CreateDateColumn, JoinColumn } from 'typeorm';
import { Envio } from '../envios/envio.entity';
import { EstadoEnvio } from '../envios/estado-envio.entity';

@Entity('seguimiento')
export class Seguimiento {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => Envio, (e) => e.seguimientos)
  @JoinColumn({ name: 'envio_id' })
  envio: Envio;

  @ManyToOne(() => EstadoEnvio, (e) => e.seguimientos)
  @JoinColumn({ name: 'estado_id' })
  estado: EstadoEnvio;

  @Column({ type: 'text', nullable: true })
  ubicacion: string;

  @CreateDateColumn()
  fecha: Date;

  @Column({ type: 'text', nullable: true })
  observaciones: string;
}
