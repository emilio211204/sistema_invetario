import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { VariantesController } from './variantes.controller';
import { VariantesService } from './variantes.service';
import { VarianteProducto } from './entities/variante.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([VarianteProducto]),
  ],
  controllers: [VariantesController],
  providers: [VariantesService],
})
export class VariantesModule {}