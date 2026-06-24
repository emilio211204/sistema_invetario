import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
} from 'typeorm';

@Entity({
  schema: 'sistema',
  name: 'facturas',
})
export class Factura {

  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  numero_factura: string;

  @Column()
  cliente_id: number;

  @Column()
  usuario_id: number;

  @Column()
  fecha: Date;

  @Column('numeric')
  subtotal: number;

  @Column('numeric')
  iva: number;

  @Column('numeric')
  descuento: number;

  @Column('numeric')
  total: number;
}