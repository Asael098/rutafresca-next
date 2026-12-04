import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { Repository } from 'typeorm';
import { Productor } from '@/entities/productor.entity';
import { HttpError } from '@/lib/http-error';
import { ProductorService } from '@/services/productor.service';

describe('ProductorService - INNER JOIN #2 (findAllWithUsuarioYRol)', () => {
  const mockQueryBuilder = {
    innerJoinAndSelect: vi.fn().mockReturnThis(),
    orderBy: vi.fn().mockReturnThis(),
    getMany: vi.fn(),
  };

  const mockRepo = {
    createQueryBuilder: vi.fn(() => mockQueryBuilder),
  } as unknown as Repository<Productor>;

  let service: ProductorService;

  beforeEach(() => {
    vi.clearAllMocks();
    service = new ProductorService(mockRepo);
  });

  it('retorna productores con cuenta de usuario y rol sin exponer contraseña (éxito)', async () => {
    mockQueryBuilder.getMany.mockResolvedValue([
      {
        idProductor: 1,
        idZona: 1,
        idUsuario: 1,
        nombre: 'Huerta Norte',
        contacto: 'Juan Perez',
        telefono: '5551112233',
        direccion: 'Av Norte 100',
        activo: 1,
        usuario: {
          idUsuario: 1,
          correo: 'p1@granja.com',
          contrasena: 'pwd_hash_1',
          rol: { idRol: 1, nombre: 'Productor' },
        },
      },
    ]);

    const result = await service.findAllWithUsuarioYRol();

    expect(mockQueryBuilder.innerJoinAndSelect).toHaveBeenNthCalledWith(
      1,
      'productor.usuario',
      'usuario',
    );
    expect(mockQueryBuilder.innerJoinAndSelect).toHaveBeenNthCalledWith(
      2,
      'usuario.rol',
      'rol',
    );
    expect(result).toEqual([
      {
        id: 1,
        idZona: 1,
        nombre: 'Huerta Norte',
        contacto: 'Juan Perez',
        telefono: '5551112233',
        direccion: 'Av Norte 100',
        activo: true,
        cuenta: {
          idUsuario: 1,
          correo: 'p1@granja.com',
          rol: 'Productor',
        },
      },
    ]);
    expect(
      (result[0].cuenta as Record<string, unknown>).contrasena,
    ).toBeUndefined();
  });

  it('lanza HttpError 404 cuando no hay productores asociados (error)', async () => {
    mockQueryBuilder.getMany.mockResolvedValue([]);

    await expect(service.findAllWithUsuarioYRol()).rejects.toThrow(HttpError);
    await expect(service.findAllWithUsuarioYRol()).rejects.toMatchObject({
      statusCode: 404,
    });
  });
});
