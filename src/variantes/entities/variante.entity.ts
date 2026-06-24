import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
} from 'typeorm';

@Entity({
  schema: 'sistema',
  name: 'variantes_producto',
})
export class VarianteProducto {

  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  producto_id: number;

  @Column()
  talla_id: number;

  @Column()
  color_id: number;

  @Column()
  codigo_barras: string;

  @Column('numeric')
  precio_compra: number;

  @Column('numeric')
  precio_venta: number;

  @Column()
  stock: number;

  @Column()
  stock_minimo: number;
}