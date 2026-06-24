import {
  Controller,
  Get,
  Post,
  Body,
} from '@nestjs/common';

import { FacturasService } from './facturas.service';
import { CreateFacturaDto } from './dto/create-factura.dto';

@Controller('facturas')
export class FacturasController {
  constructor(
    private readonly facturasService: FacturasService,
  ) {}

@Post()
crearFactura(@Body() body: any) {
  console.log('BODY RECIBIDO:', body);
  return this.facturasService.crearFactura(body);
}

  @Get()
  findAll() {
    return this.facturasService.findAll();
  }
}