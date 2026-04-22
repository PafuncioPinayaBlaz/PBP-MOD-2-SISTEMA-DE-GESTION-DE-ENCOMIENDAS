import { Entity, PrimaryGeneratedColumn, Column, OneToMany, ManyToMany, JoinTable } from 'typeorm';
import { Empleado } from '../empleados/empleado.entity';
import { Cliente } from '../clientes/cliente.entity';

@Entity('sucursal')
export class Sucursal {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 100 })
  nombre: string;

  @Column({ type: 'text' })
  direccion: string;

  @Column({ length: 100, nullable: true })
  ciudad: string;

  @Column({ length: 20, nullable: true })
  telefono: string;

  @OneToMany(() => Empleado, (e) => e.sucursal)
  empleados: Empleado[];

  @ManyToMany(() => Cliente, (c) => c.sucursales)
  @JoinTable({
    name: 'cliente_sucursal',
    joinColumn: { name: 'sucursal_id' },
    inverseJoinColumn: { name: 'cliente_id' },
  })
  clientes: Cliente[];
}
