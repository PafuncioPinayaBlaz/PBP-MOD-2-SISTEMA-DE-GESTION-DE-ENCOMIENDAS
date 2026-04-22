import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { Sucursal } from '../sucursales/sucursal.entity';

@Entity('empleado')
export class Empleado {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 100, nullable: true })
  nombre: string;

  @Column({ length: 100, nullable: true })
  apellido: string;

  @Column({ length: 100, nullable: true })
  cargo: string;

  @Column({ length: 20, nullable: true })
  telefono: string;

  @ManyToOne(() => Sucursal, (s) => s.empleados)
  @JoinColumn({ name: 'sucursal_id' })
  sucursal: Sucursal;
}
