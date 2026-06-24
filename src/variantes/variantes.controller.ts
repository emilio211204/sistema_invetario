import {
  Controller,
  Get,
  Param,
} from '@nestjs/common';

import { VariantesService } from './variantes.service';

@Controller('variantes')
export class VariantesController {

  constructor(
    private readonly service: VariantesService,
  ) {}

  @Get('codigo/:codigo')
  findByBarcode(
    @Param('codigo') codigo: string,
  ) {
    return this.service.findByBarcode(codigo);
  }
}