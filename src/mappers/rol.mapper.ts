import { Rol } from '@/entities/rol.entity';

export interface RolResponseDto {
  id: number;
  nombre: string;
}

export class RolMapper {
  static toResponse(entity: Rol): RolResponseDto {
    return {
      id: Number(entity.idRol),
      nombre: entity.nombre,
    };
  }

  static toResponseList(entities: Rol[]): RolResponseDto[] {
    return entities.map((entity) => this.toResponse(entity));
  }
}
