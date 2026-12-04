import { Productor } from '@/entities/productor.entity';

export interface ProductorResponseDto {
  id: number;
  idZona: number;
  idUsuario: number;
  nombre: string;
  contacto: string | null;
  telefono: string | null;
  direccion: string | null;
  activo: boolean;
}

export interface ProductorConUsuarioResponseDto {
  id: number;
  idZona: number;
  nombre: string;
  contacto: string | null;
  telefono: string | null;
  direccion: string | null;
  activo: boolean;
  cuenta: {
    idUsuario: number;
    correo: string;
    rol: string;
  };
}

export class ProductorMapper {
  static toResponse(entity: Productor): ProductorResponseDto {
    return {
      id: Number(entity.idProductor),
      idZona: Number(entity.idZona),
      idUsuario: Number(entity.idUsuario),
      nombre: entity.nombre,
      contacto: entity.contacto ?? null,
      telefono: entity.telefono ?? null,
      direccion: entity.direccion ?? null,
      activo: Number(entity.activo) === 1,
    };
  }

  static toResponseList(entities: Productor[]): ProductorResponseDto[] {
    return entities.map((entity) => this.toResponse(entity));
  }

  /**
   * Transforma el resultado de PRODUCTOR INNER JOIN USUARIO INNER JOIN ROL
   * omitiendo la contraseña del usuario.
   */
  static toResponseWithUsuario(
    entity: Productor,
  ): ProductorConUsuarioResponseDto {
    return {
      id: Number(entity.idProductor),
      idZona: Number(entity.idZona),
      nombre: entity.nombre,
      contacto: entity.contacto ?? null,
      telefono: entity.telefono ?? null,
      direccion: entity.direccion ?? null,
      activo: Number(entity.activo) === 1,
      cuenta: {
        idUsuario: Number(entity.usuario.idUsuario),
        correo: entity.usuario.correo,
        rol: entity.usuario.rol?.nombre ?? 'Sin rol',
      },
    };
  }

  static toResponseWithUsuarioList(
    entities: Productor[],
  ): ProductorConUsuarioResponseDto[] {
    return entities.map((entity) => this.toResponseWithUsuario(entity));
  }
}
