import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, ManyToOne, OneToMany, OneToOne, JoinColumn } from 'typeorm';
import { Cliente } from '../clientes/cliente.entity';
import { DetalleEncomienda } from './detalle-encomienda.entity';
import { Seguro } from './seguro.entity';
import { Envio } from '../envios/envio.entity';

@Entity('encomienda')
export class Encomienda {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 50, unique: true })
  codigo: string;

  @ManyToOne(() => Cliente, (c) => c.encomiendas_enviadas)
  @JoinColumn({ name: 'remitente_id' })
  remitente: Cliente;

  @ManyToOne(() => Cliente, (c) => c.encomiendas_recibidas)
  @JoinColumn({ name: 'destinatario_id' })
  destinatario: Cliente;

  @Column({ type: 'text', nullable: true })
  descripcion: string;

  @Column({ type: 'decimal', precision: 10, scale: 2, nullable: true })
  peso: number;

  @Column({ type: 'decimal', precision: 10, scale: 2, nullable: true })
  volumen: number;

  @Column({ name: 'valor_declarado', type: 'decimal', precision: 10, scale: 2, nullable: true })
  valorDeclarado: number;

  @CreateDateColumn({ name: 'fecha_registro' })
  fechaRegistro: Date;

  @OneToMany(() => DetalleEncomienda, (d) => d.encomienda)
  detalles: DetalleEncomienda[];

  @OneToOne(() => Seguro, (s) => s.encomienda)
  seguro: Seguro;

  @OneToOne(() => Envio, (e) => e.encomienda)
  envio: Envio;
}
