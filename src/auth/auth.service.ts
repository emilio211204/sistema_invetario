import {
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { JwtService } from '@nestjs/jwt';

import { Usuario } from '../usuarios/entities/usuario.entity';
import { LoginDto } from './dto/login.dto';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(Usuario)
    private usuarioRepo: Repository<Usuario>,

    private jwtService: JwtService,
  ) {}

 async login(data: LoginDto) {
  console.log('BODY:', data);

  const usuario = await this.usuarioRepo.findOne({
    where: {
      usuario: data.usuario,
    },
  });

  console.log('USUARIO BD:', usuario);

  if (!usuario) {
    throw new UnauthorizedException(
      'Usuario no existe',
    );
  }

  console.log('PASSWORD BD:', usuario.password);
  console.log('PASSWORD POSTMAN:', data.password);

  if (usuario.password !== data.password) {
    throw new UnauthorizedException(
      'Contraseña incorrecta',
    );
  }

  const payload = {
    sub: usuario.id,
    usuario: usuario.usuario,
    rol_id: usuario.rol_id,
  };

  return {
    access_token: this.jwtService.sign(payload),
    usuario: usuario.usuario,
    rol_id: usuario.rol_id,
  };
}
}
