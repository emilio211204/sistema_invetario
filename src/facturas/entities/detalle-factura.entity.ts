import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
} from 'typeorm';

@Entity({
  schema: 'sistema',
  name: 'detalle_facturas',
})
export class DetalleFactura {

  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  factura_id: number;

  @Column()
  variante_id: number;

  @Column()
  cantidad: number;

  @Column('numeric')
  precio_unitario: number;

  @Column('numeric')
  subtotal: number;
}