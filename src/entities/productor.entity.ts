import {
  Column,
  Entity,
  JoinColumn,
  OneToMany,
  OneToOne,
  PrimaryGeneratedColumn,
  type Relation,
} from 'typeorm';
import { Usuario } from './usuario.entity';
import { Producto } from './producto.entity';

@Entity({ name: 'PRODUCTOR' })
export class Productor {
  @PrimaryGeneratedColumn('identity', { name: 'ID_PRODUCTOR' })
  idProductor: number;

  @Column({ name: 'ID_ZONA', type: 'number' })
  idZona: number;

  @Column({ name: 'ID_USUARIO', type: 'number', unique: true })
  idUsuario: number;

  @Column({ name: 'NOMBRE', type: 'varchar2', length: 100 })
  nombre: string;

  @Column({ name: 'CONTACTO', type: 'varchar2', length: 100, nullable: true })
  contacto: string | null;

  @Column({ name: 'TELEFONO', type: 'varchar2', length: 20, nullable: true })
  telefono: string | null;

  @Column({ name: 'DIRECCION', type: 'varchar2', length: 255, nullable: true })
  direccion: string | null;

  @Column({ name: 'ACTIVO', type: 'number', default: 1 })
  activo: number;

  @OneToOne(() => Usuario, (usuario) => usuario.productor)
  @JoinColumn({ name: 'ID_USUARIO' })
  usuario: Relation<Usuario>;

  @OneToMany(() => Producto, (producto) => producto.productor)
  productos: Relation<Producto[]>;
}
