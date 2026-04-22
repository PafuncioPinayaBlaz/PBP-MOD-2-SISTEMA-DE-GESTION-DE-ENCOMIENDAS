import { Entity, PrimaryGeneratedColumn, Column, OneToOne, ManyToOne, OneToMany, JoinColumn } from 'typeorm';
import { Encomienda } from '../encomiendas/encomienda.entity';
import { Sucursal } from '../sucursales/sucursal.entity';
import { EstadoEnvio } from './estado-envio.entity';
import { Seguimiento } from '../seguimiento/seguimiento.entity';
import { Pago } from '../pagos/pago.entity';
import { Entrega } from './entrega.entity';

@Entity('envio')
export class Envio {
  @PrimaryGeneratedColumn()
  id: number;

  @OneToOne(() => Encomienda, (e) => e.envio)
  @JoinColumn({ name: 'encomienda_id' })
  encomienda: Encomienda;

  @ManyToOne(() => Sucursal)
  @JoinColumn({ name: 'sucursal_origen_id' })
  sucursalOrigen: Sucursal;

  @ManyToOne(() => Sucursal)
  @JoinColumn({ name: 'sucursal_destino_id' })
  sucursalDestino: Sucursal;

  @Column({ name: 'fecha_envio', type: 'timestamp', nullable: true })
  fechaEnvio: Date;

  @Column({ name: 'fecha_estimada', type: 'timestamp', nullable: true })
  fechaEstimada: Date;

  @Column({ type: 'decimal', precision: 10, scale: 2, nullable: true })
  costo: number;

  @ManyToOne(() => EstadoEnvio, (e) => e.envios)
  @JoinColumn({ name: 'estado_id' })
  estado: EstadoEnvio;

  @OneToMany(() => Seguimiento, (s) => s.envio)
  seguimientos: Seguimiento[];

  @OneToMany(() => Pago, (p) => p.envio)
  pagos: Pago[];

  @OneToOne(() => Entrega, (e) => e.envio)
  entrega: Entrega;
}
