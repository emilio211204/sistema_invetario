import {
  Controller,
  Get,
  Post,
  Delete,
  Param,
  Body,
} from '@nestjs/common';

import { ProductosService } from './productos.service';
import { CreateProductoDto } from './dto/create-producto.dto';

@Controller('productos')
export class ProductosController {
  constructor(
    private readonly productosService: ProductosService,
  ) {}

  @Get()
  findAll() {
    return this.productosService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.productosService.findOne(Number(id));
  }

  @Post()
  create(@Body() body: any) {
    return this.productosService.create(body);
}

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.productosService.remove(Number(id));
  }
}