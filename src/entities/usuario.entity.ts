import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToOne,
  PrimaryGeneratedColumn,
  type Relation,
} from 'typeorm';
import { Rol } from './rol.entity';
import { Productor } from './productor.entity';

@Entity({ name: 'USUARIO' })
export class Usuario {
  @PrimaryGeneratedColumn('identity', { name: 'ID_USUARIO' })
  idUsuario: number;

  @Column({ name: 'CORREO', type: 'varchar2', length: 100, unique: true })
  correo: string;

  @Column({ name: 'CONTRASENA', type: 'varchar2', length: 255 })
  contrasena: string;

  @Column({ name: 'ID_ROL', type: 'number' })
  idRol: number;

  @ManyToOne(() => Rol, (rol) => rol.usuarios)
  @JoinColumn({ name: 'ID_ROL' })
  rol: Relation<Rol>;

  @OneToOne(() => Productor, (productor) => productor.usuario)
  productor: Relation<Productor>;
}
