import {
  IsString,
  IsOptional,
  IsNumber,
  IsBoolean,
} from 'class-validator';

export class CreateProductoDto {
  @IsString()
  codigo_producto: string;

  @IsString()
  nombre: string;

  @IsOptional()
  descripcion?: string;

  @IsOptional()
  @IsNumber()
  categoria_id?: number;

  @IsOptional()
  @IsNumber()
  marca_id?: number;

  @IsOptional()
  genero?: string;

  @IsOptional()
  imagen?: string;

  @IsOptional()
  @IsBoolean()
  activo?: boolean;
}