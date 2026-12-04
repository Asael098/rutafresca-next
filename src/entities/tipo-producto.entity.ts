import {
  Column,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
  type Relation,
} from 'typeorm';
import { Producto } from './producto.entity';

@Entity({ name: 'TIPO_PRODUCTO' })
export class TipoProducto {
  @PrimaryGeneratedColumn('identity', { name: 'ID_TIPO_PRODUCTO' })
  idTipoProducto: number;

  @Column({ name: 'NOMBRE', type: 'varchar2', length: 50 })
  nombre: string;

  @Column({ name: 'VIDA_ANAQUEL_HORAS', type: 'number' })
  vidaAnaquelHoras: number;

  @Column({ name: 'CONDICION_TRANSPORTE', type: 'varchar2', length: 100 })
  condicionTransporte: string;

  @Column({
    name: 'TEMP_MAX_C',
    type: 'number',
    precision: 5,
    scale: 2,
    nullable: true,
  })
  tempMaxC: number | null;

  @OneToMany(() => Producto, (producto) => producto.tipoProducto)
  productos: Relation<Producto[]>;
}
