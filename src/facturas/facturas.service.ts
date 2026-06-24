import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Factura } from './entities/factura.entity';
import { DetalleFactura } from './entities/detalle-factura.entity';
import { VarianteProducto } from '../variantes/entities/variante.entity';

import { CreateFacturaDto } from './dto/create-factura.dto';

@Injectable()
export class FacturasService {
  constructor(
    @InjectRepository(Factura)
    private facturaRepo: Repository<Factura>,

    @InjectRepository(DetalleFactura)
    private detalleRepo: Repository<DetalleFactura>,

    @InjectRepository(VarianteProducto)
    private varianteRepo: Repository<VarianteProducto>,
  ) {}

  async crearFactura(data: CreateFacturaDto) {
    let subtotal = 0;

    for (const item of data.detalles) {
      subtotal += item.cantidad * item.precio_unitario;
    }

    const iva = subtotal * 0.15;
    const total = subtotal + iva - (data.descuento || 0);

    const ultimaFactura = await this.facturaRepo.count();

    const numeroFactura =
      'FAC-' +
      String(ultimaFactura + 1).padStart(6, '0');

    const factura = await this.facturaRepo.save({
      numero_factura: numeroFactura,
      cliente_id: data.cliente_id,
      usuario_id: data.usuario_id,
      fecha: new Date(),
      subtotal,
      iva,
      descuento: data.descuento || 0,
      total,
    });

    for (const item of data.detalles) {
      await this.detalleRepo.save({
        factura_id: factura.id,
        variante_id: item.variante_id,
        cantidad: item.cantidad,
        precio_unitario: item.precio_unitario,
        subtotal:
          item.cantidad * item.precio_unitario,
      });

      const variante =
        await this.varianteRepo.findOne({
          where: {
            id: item.variante_id,
          },
        });

      if (variante) {
        variante.stock =
          variante.stock - item.cantidad;

        await this.varianteRepo.save(variante);
      }
    }

    return {
      mensaje: 'Factura creada',
      numero_factura: numeroFactura,
      factura_id: factura.id,
      subtotal,
      iva,
      total,
    };
  }

  findAll() {
    return this.facturaRepo.find();
  }
}