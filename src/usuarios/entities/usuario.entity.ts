import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
} from 'typeorm';

@Entity({
  schema: 'sistema',
  name: 'usuarios',
})
export class Usuario {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  nombre: string;

  @Column()
  usuario: string;

  @Column()
  password: string;

  @Column()
  rol_id: number;

  @Column()
  activo: boolean;

  @Column()
  fecha_creacion: Date;
}