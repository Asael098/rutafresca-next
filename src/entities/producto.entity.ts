import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  type Relation,
} from 'typeorm';
import { Productor } from './productor.entity';
import { TipoProducto } from './tipo-producto.entity';

@Entity({ name: 'PRODUCTO' })
export class Producto {
  @PrimaryGeneratedColumn('identity', { name: 'ID_PRODUCTO' })
  idProducto: number;

  @Column({ name: 'ID_PRODUCTOR', type: 'number' })
  idProductor: number;

  @Column({ name: 'ID_TIPO_PRODUCTO', type: 'number' })
  idTipoProducto: number;

  @Column({ name: 'NOMBRE', type: 'varchar2', length: 100 })
  nombre: string;

  @Column({ name: 'DESCRIPCION', type: 'varchar2', length: 255, nullable: true })
  descripcion: string | null;

  @Column({
    name: 'PRECIO_UNITARIO',
    type: 'number',
    precision: 10,
    scale: 2,
  })
  precioUnitario: number;

  @Column({ name: 'UNIDAD_MEDIDA', type: 'varchar2', length: 20 })
  unidadMedida: string;

  @Column({ name: 'ACTIVO', type: 'number', default: 1 })
  activo: number;

  @ManyToOne(() => Productor, (productor) => productor.productos)
  @JoinColumn({ name: 'ID_PRODUCTOR' })
  productor: Relation<Productor>;

  @ManyToOne(() => TipoProducto, (tipo) => tipo.productos)
  @JoinColumn({ name: 'ID_TIPO_PRODUCTO' })
  tipoProducto: Relation<TipoProducto>;
}
