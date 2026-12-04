import {
  Column,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
  type Relation,
} from 'typeorm';
import { Usuario } from './usuario.entity';

@Entity({ name: 'ROL' })
export class Rol {
  @PrimaryGeneratedColumn('identity', { name: 'ID_ROL' })
  idRol: number;

  @Column({ name: 'NOMBRE', type: 'varchar2', length: 50, unique: true })
  nombre: string;

  @OneToMany(() => Usuario, (usuario) => usuario.rol)
  usuarios: Relation<Usuario[]>;
}
