import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, OneToMany, ManyToMany } from 'typeorm';
import { Encomienda } from '../encomiendas/encomienda.entity';
import { ContactoCliente } from './contacto-cliente.entity';
import { Sucursal } from '../sucursales/sucursal.entity';

@Entity('cliente')
export class Cliente {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 100 })
  nombre: string;

  @Column({ length: 100 })
  apellido: string;

  @Column({ length: 20, unique: true, nullable: true })
  ci: string;

  @Column({ length: 20, nullable: true })
  telefono: string;

  @Column({ length: 100, nullable: true })
  email: string;

  @Column({ type: 'text', nullable: true })
  direccion: string;

  @CreateDateColumn({ name: 'fecha_registro' })
  fechaRegistro: Date;

  @OneToMany(() => Encomienda, (e) => e.remitente)
  encomiendas_enviadas: Encomienda[];

  @OneToMany(() => Encomienda, (e) => e.destinatario)
  encomiendas_recibidas: Encomienda[];

  @OneToMany(() => ContactoCliente, (c) => c.cliente)
  contactos: ContactoCliente[];

  @ManyToMany(() => Sucursal, (s) => s.clientes)
  sucursales: Sucursal[];
}
