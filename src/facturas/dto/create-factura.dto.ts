import { CreateDetalleDto } from './create-detalle.dto';

export class CreateFacturaDto {

  cliente_id: number;

  usuario_id: number;

  descuento: number;

  detalles: CreateDetalleDto[];
}