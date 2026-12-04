import { Usuario } from '@/entities/usuario.entity';

export interface UsuarioResponseDto {
  id: number;
  correo: string;
  idRol: number;
}

export interface UsuarioConRolResponseDto {
  id: number;
  correo: string;
  rol: {
    id: number;
    nombre: string;
  };
}

export class UsuarioMapper {
  /**
   * Omite deliberadamente la columna interna `contrasena`.
   */
  static toResponse(entity: Usuario): UsuarioResponseDto {
    return {
      id: Number(entity.idUsuario),
      correo: entity.correo,
      idRol: Number(entity.idRol),
    };
  }

  static toResponseList(entities: Usuario[]): UsuarioResponseDto[] {
    return entities.map((entity) => this.toResponse(entity));
  }

  static toResponseWithRol(entity: Usuario): UsuarioConRolResponseDto {
    return {
      id: Number(entity.idUsuario),
      correo: entity.correo,
      rol: {
        id: Number(entity.rol.idRol),
        nombre: entity.rol.nombre,
      },
    };
  }

  static toResponseWithRolList(
    entities: Usuario[],
  ): UsuarioConRolResponseDto[] {
    return entities.map((entity) => this.toResponseWithRol(entity));
  }
}
