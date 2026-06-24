import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { VarianteProducto } from './entities/variante.entity';

@Injectable()
export class VariantesService {

  constructor(
    @InjectRepository(VarianteProducto)
    private readonly repo: Repository<VarianteProducto>,
  ) {}

  findByBarcode(codigo: string) {
    return this.repo.findOne({
      where: {
        codigo_barras: codigo,
      },
    });
  }
}