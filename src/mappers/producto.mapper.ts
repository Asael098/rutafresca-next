import { Producto } from '@/entities/producto.entity';

export interface ProductoResponseDto {
  id: number;
  idProductor: number;
  idTipoProducto: number;
  nombre: string;
  descripcion: string | null;
  precioUnitario: number;
  unidadMedida: string;
  activo: boolean;
}

export interface ProductoConTipoResponseDto {
  id: number;
  nombre: string;
  descripcion: string | null;
  precioUnitario: number;
  unidadMedida: string;
  activo: boolean;
  tipoProducto: {
    id: number;
    nombre: string;
    vidaAnaquelHoras: number;
    condicionTransporte: string;
    tempMaxC: number | null;
  };
}

export interface ProductoConProductorResponseDto {
  id: number;
  nombre: string;
  precioUnitario: number;
  unidadMedida: string;
  activo: boolean;
  productor: {
    id: number;
    nombre: string;
    contacto: string | null;
    telefono: string | null;
    idZona: number;
  };
}

export interface ProductoDetalleCompletoResponseDto {
  id: number;
  nombre: string;
  descripcion: string | null;
  precioUnitario: number;
  unidadMedida: string;
  activo: boolean;
  productor: {
    id: number;
    nombre: string;
    contacto: string | null;
    telefono: string | null;
  };
  tipoProducto: {
    id: number;
    nombre: string;
    vidaAnaquelHoras: number;
    condicionTransporte: string;
    tempMaxC: number | null;
  };
}

export class ProductoMapper {
  static toResponse(entity: Producto): ProductoResponseDto {
    return {
      id: Number(entity.idProducto),
      idProductor: Number(entity.idProductor),
      idTipoProducto: Number(entity.idTipoProducto),
      nombre: entity.nombre,
      descripcion: entity.descripcion ?? null,
      precioUnitario: Number(entity.precioUnitario),
      unidadMedida: entity.unidadMedida,
      activo: Number(entity.activo) === 1,
    };
  }

  static toResponseList(entities: Producto[]): ProductoResponseDto[] {
    return entities.map((entity) => this.toResponse(entity));
  }

  static toResponseWithTipo(entity: Producto): ProductoConTipoResponseDto {
    return {
      id: Number(entity.idProducto),
      nombre: entity.nombre,
      descripcion: entity.descripcion ?? null,
      precioUnitario: Number(entity.precioUnitario),
      unidadMedida: entity.unidadMedida,
      activo: Number(entity.activo) === 1,
      tipoProducto: {
        id: Number(entity.tipoProducto.idTipoProducto),
        nombre: entity.tipoProducto.nombre,
        vidaAnaquelHoras: Number(entity.tipoProducto.vidaAnaquelHoras),
        condicionTransporte: entity.tipoProducto.condicionTransporte,
        tempMaxC:
          entity.tipoProducto.tempMaxC !== null &&
          entity.tipoProducto.tempMaxC !== undefined
            ? Number(entity.tipoProducto.tempMaxC)
            : null,
      },
    };
  }

  static toResponseWithTipoList(
    entities: Producto[],
  ): ProductoConTipoResponseDto[] {
    return entities.map((entity) => this.toResponseWithTipo(entity));
  }

  static toResponseWithProductor(
    entity: Producto,
  ): ProductoConProductorResponseDto {
    return {
      id: Number(entity.idProducto),
      nombre: entity.nombre,
      precioUnitario: Number(entity.precioUnitario),
      unidadMedida: entity.unidadMedida,
      activo: Number(entity.activo) === 1,
      productor: {
        id: Number(entity.productor.idProductor),
        nombre: entity.productor.nombre,
        contacto: entity.productor.contacto ?? null,
        telefono: entity.productor.telefono ?? null,
        idZona: Number(entity.productor.idZona),
      },
    };
  }

  static toResponseWithProductorList(
    entities: Producto[],
  ): ProductoConProductorResponseDto[] {
    return entities.map((entity) => this.toResponseWithProductor(entity));
  }

  static toDetalleCompleto(
    entity: Producto,
  ): ProductoDetalleCompletoResponseDto {
    return {
      id: Number(entity.idProducto),
      nombre: entity.nombre,
      descripcion: entity.descripcion ?? null,
      precioUnitario: Number(entity.precioUnitario),
      unidadMedida: entity.unidadMedida,
      activo: Number(entity.activo) === 1,
      productor: {
        id: Number(entity.productor.idProductor),
        nombre: entity.productor.nombre,
        contacto: entity.productor.contacto ?? null,
        telefono: entity.productor.telefono ?? null,
      },
      tipoProducto: {
        id: Number(entity.tipoProducto.idTipoProducto),
        nombre: entity.tipoProducto.nombre,
        vidaAnaquelHoras: Number(entity.tipoProducto.vidaAnaquelHoras),
        condicionTransporte: entity.tipoProducto.condicionTransporte,
        tempMaxC:
          entity.tipoProducto.tempMaxC !== null &&
          entity.tipoProducto.tempMaxC !== undefined
            ? Number(entity.tipoProducto.tempMaxC)
            : null,
      },
    };
  }

  static toDetalleCompletoList(
    entities: Producto[],
  ): ProductoDetalleCompletoResponseDto[] {
    return entities.map((entity) => this.toDetalleCompleto(entity));
  }
}
