import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
} from 'typeorm';

@Entity({
  schema: 'sistema',
  name: 'productos',
})
export class Producto {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  codigo_producto: string;

  @Column()
  nombre: string;

  @Column({
    nullable: true,
  })
  descripcion: string;

  @Column({
    nullable: true,
  })
  categoria_id: number;

  @Column({
    nullable: true,
  })
  marca_id: number;

  @Column({
    nullable: true,
  })
  genero: string;

  @Column({
    nullable: true,
  })
  imagen: string;

  @Column({
    default: true,
  })
  activo: boolean;
}