import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { FacturasController } from './facturas.controller';
import { FacturasService } from './facturas.service';

import { Factura } from './entities/factura.entity';
import { DetalleFactura } from './entities/detalle-factura.entity';

import { VarianteProducto } from '../variantes/entities/variante.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      Factura,
      DetalleFactura,
      VarianteProducto,
    ]),
  ],
  controllers: [FacturasController],
  providers: [FacturasService],
})
export class FacturasModule {}