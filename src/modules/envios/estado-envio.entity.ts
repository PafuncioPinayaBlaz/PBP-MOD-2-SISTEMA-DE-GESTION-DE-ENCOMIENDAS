import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { Envio } from './envio.entity';
import { Seguimiento } from '../seguimiento/seguimiento.entity';

@Entity('estado_envio')
export class EstadoEnvio {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 50, nullable: true })
  nombre: string;

  @OneToMany(() => Envio, (e) => e.estado)
  envios: Envio[];

  @OneToMany(() => Seguimiento, (s) => s.estado)
  seguimientos: Seguimiento[];
}
