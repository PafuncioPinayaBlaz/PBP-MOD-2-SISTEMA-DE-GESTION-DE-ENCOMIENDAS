import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { DetalleEncomienda } from './detalle-encomienda.entity';

@Entity('tipo_paquete')
export class TipoPaquete {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 50, nullable: true })
  nombre: string;

  @Column({ type: 'text', nullable: true })
  descripcion: string;

  @OneToMany(() => DetalleEncomienda, (d) => d.tipo)
  detalles: DetalleEncomienda[];
}
