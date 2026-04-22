import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('usuario')
export class Usuario {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'nombre_usuario', length: 50, unique: true })
  nombreUsuario: string;

  @Column({ type: 'text' })
  password: string;

  @Column({ length: 50, nullable: true })
  rol: string;

  @Column({ default: true })
  estado: boolean;
}
