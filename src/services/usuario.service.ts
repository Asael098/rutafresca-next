import { Repository } from 'typeorm';
import { z } from 'zod';
import { getDataSource } from '@/data-source';
import { Usuario } from '@/entities/usuario.entity';
import { HttpError } from '@/lib/http-error';
import {
  UsuarioConRolResponseDto,
  UsuarioMapper,
  UsuarioResponseDto,
} from '@/mappers/usuario.mapper';

export const createUsuarioSchema = z.object({
  correo: z.string().trim().email('Correo inválido').max(100),
  contrasena: z.string().min(4, 'Mínimo 4 caracteres').max(255),
  idRol: z.coerce.number().int().positive('idRol debe ser entero positivo'),
});

export const updateUsuarioSchema = createUsuarioSchema.partial();

export class UsuarioService {
  constructor(private readonly injectedRepo?: Repository<Usuario>) {}

  private async getRepo(): Promise<Repository<Usuario>> {
    if (this.injectedRepo) return this.injectedRepo;
    const ds = await getDataSource();
    return ds.getRepository<Usuario>('USUARIO');
  }

  async findAll(): Promise<UsuarioResponseDto[]> {
    const repo = await this.getRepo();
    const usuarios = await repo.find({ order: { idUsuario: 'ASC' } });
    return UsuarioMapper.toResponseList(usuarios);
  }

  async findById(id: number): Promise<UsuarioResponseDto> {
    const repo = await this.getRepo();
    const usuario = await repo.findOne({ where: { idUsuario: id } });
    if (!usuario) {
      throw new HttpError(404, `No existe el usuario con id ${id}.`);
    }
    return UsuarioMapper.toResponse(usuario);
  }

  async create(input: unknown): Promise<UsuarioResponseDto> {
    const data = createUsuarioSchema.parse(input);
    const repo = await this.getRepo();
    const entity = repo.create(data);
    const saved = await repo.save(entity);
    return UsuarioMapper.toResponse(saved);
  }

  async update(id: number, input: unknown): Promise<UsuarioResponseDto> {
    const data = updateUsuarioSchema.parse(input);
    const repo = await this.getRepo();
    const usuario = await repo.findOne({ where: { idUsuario: id } });
    if (!usuario) {
      throw new HttpError(404, `No existe el usuario con id ${id}.`);
    }
    Object.assign(usuario, data);
    const updated = await repo.save(usuario);
    return UsuarioMapper.toResponse(updated);
  }

  async remove(id: number): Promise<{ deleted: boolean; id: number }> {
    const repo = await this.getRepo();
    const usuario = await repo.findOne({ where: { idUsuario: id } });
    if (!usuario) {
      throw new HttpError(404, `No existe el usuario con id ${id}.`);
    }
    await repo.remove(usuario);
    return { deleted: true, id };
  }

  /**
   * INNER JOIN #1: USUARIO INNER JOIN ROL
   * Devuelve todos los usuarios con el detalle de su rol, omitiendo la contraseña.
   */
  async findAllWithRol(): Promise<UsuarioConRolResponseDto[]> {
    const repo = await this.getRepo();
    const usuarios = await repo
      .createQueryBuilder('usuario')
      .innerJoinAndSelect('usuario.rol', 'rol')
      .orderBy('usuario.idUsuario', 'ASC')
      .getMany();

    if (!usuarios || usuarios.length === 0) {
      throw new HttpError(404, 'No se encontraron usuarios asociados a un rol.');
    }

    return UsuarioMapper.toResponseWithRolList(usuarios);
  }
}

export const usuarioService = new UsuarioService();
