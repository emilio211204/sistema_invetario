import { Injectable,BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';

import { Repository } from 'typeorm';

import { Producto } from './entities/producto.entity';

@Injectable()
export class ProductosService {
  constructor(
    @InjectRepository(Producto)
    private readonly productoRepository: Repository<Producto>,
  ) {}

  findAll() {
    return this.productoRepository.find();
  }

  findOne(id: number) {
    return this.productoRepository.findOne({
      where: { id },
    });
  }

  async create(data: Partial<Producto>) {
  try {
    return await this.productoRepository.save(data);
  } catch (error) {
    if (error.code === '23505') {
      throw new BadRequestException(
        'Ya existe un producto con ese código',
      );
    }

    throw error;
  }
}

  async remove(id: number) {
    const producto = await this.findOne(id);

    if (!producto) {
      return {
        message: 'Producto no encontrado',
      };
    }

    await this.productoRepository.remove(producto);

    return {
      message: 'Producto eliminado',
    };
  }
}