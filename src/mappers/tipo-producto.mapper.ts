import { TipoProducto } from '@/entities/tipo-producto.entity';

export interface TipoProductoResponseDto {
  id: number;
  nombre: string;
  vidaAnaquelHoras: number;
  condicionTransporte: string;
  tempMaxC: number | null;
}

export class TipoProductoMapper {
  static toResponse(entity: TipoProducto): TipoProductoResponseDto {
    return {
      id: Number(entity.idTipoProducto),
      nombre: entity.nombre,
      vidaAnaquelHoras: Number(entity.vidaAnaquelHoras),
      condicionTransporte: entity.condicionTransporte,
      tempMaxC:
        entity.tempMaxC !== null && entity.tempMaxC !== undefined
          ? Number(entity.tempMaxC)
          : null,
    };
  }

  static toResponseList(entities: TipoProducto[]): TipoProductoResponseDto[] {
    return entities.map((entity) => this.toResponse(entity));
  }
}
