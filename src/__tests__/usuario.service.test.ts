import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { Repository } from 'typeorm';
import { Usuario } from '@/entities/usuario.entity';
import { HttpError } from '@/lib/http-error';
import { UsuarioService } from '@/services/usuario.service';

describe('UsuarioService - INNER JOIN #1 (findAllWithRol)', () => {
  const mockQueryBuilder = {
    innerJoinAndSelect: vi.fn().mockReturnThis(),
    orderBy: vi.fn().mockReturnThis(),
    getMany: vi.fn(),
  };

  const mockRepo = {
    createQueryBuilder: vi.fn(() => mockQueryBuilder),
  } as unknown as Repository<Usuario>;

  let service: UsuarioService;

  beforeEach(() => {
    vi.clearAllMocks();
    service = new UsuarioService(mockRepo);
  });

  it('retorna usuarios con su rol mapeados a DTO y sin contraseña (éxito)', async () => {
    mockQueryBuilder.getMany.mockResolvedValue([
      {
        idUsuario: 1,
        correo: 'p1@granja.com',
        contrasena: 'pwd_hash_1',
        idRol: 1,
        rol: { idRol: 1, nombre: 'Productor' },
      },
    ]);

    const result = await service.findAllWithRol();

    expect(mockRepo.createQueryBuilder).toHaveBeenCalledWith('usuario');
    expect(mockQueryBuilder.innerJoinAndSelect).toHaveBeenCalledWith(
      'usuario.rol',
      'rol',
    );
    expect(result).toEqual([
      {
        id: 1,
        correo: 'p1@granja.com',
        rol: { id: 1, nombre: 'Productor' },
      },
    ]);
    expect((result[0] as Record<string, unknown>).contrasena).toBeUndefined();
  });

  it('lanza HttpError 404 cuando no existen usuarios con rol (error)', async () => {
    mockQueryBuilder.getMany.mockResolvedValue([]);

    await expect(service.findAllWithRol()).rejects.toThrow(HttpError);
    await expect(service.findAllWithRol()).rejects.toMatchObject({
      statusCode: 404,
    });
  });
});
