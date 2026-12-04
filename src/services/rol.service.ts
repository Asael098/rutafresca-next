import { Repository } from 'typeorm';
import { z } from 'zod';
import { getDataSource } from '@/data-source';
import { Rol } from '@/entities/rol.entity';
import { HttpError } from '@/lib/http-error';
import { RolMapper, RolResponseDto } from '@/mappers/rol.mapper';

export const createRolSchema = z.object({
  nombre: z.string().trim().min(1, 'El nombre es obligatorio').max(50),
});

export const updateRolSchema = createRolSchema.partial();

export type CreateRolInput = z.infer<typeof createRolSchema>;
export type UpdateRolInput = z.infer<typeof updateRolSchema>;

export class RolService {
  constructor(private readonly injectedRepo?: Repository<Rol>) {}

  private async getRepo(): Promise<Repository<Rol>> {
    if (this.injectedRepo) return this.injectedRepo;
    const ds = await getDataSource();
    return ds.getRepository<Rol>('ROL');
  }

  async findAll(): Promise<RolResponseDto[]> {
    const repo = await this.getRepo();
    const roles = await repo.find({ order: { idRol: 'ASC' } });
    return RolMapper.toResponseList(roles);
  }

  async findById(id: number): Promise<RolResponseDto> {
    const repo = await this.getRepo();
    const rol = await repo.findOne({ where: { idRol: id } });
    if (!rol) {
      throw new HttpError(404, `No existe el rol con id ${id}.`);
    }
    return RolMapper.toResponse(rol);
  }

  async create(input: unknown): Promise<RolResponseDto> {
    const data = createRolSchema.parse(input);
    const repo = await this.getRepo();
    const entity = repo.create(data);
    const saved = await repo.save(entity);
    return RolMapper.toResponse(saved);
  }

  async update(id: number, input: unknown): Promise<RolResponseDto> {
    const data = updateRolSchema.parse(input);
    const repo = await this.getRepo();
    const rol = await repo.findOne({ where: { idRol: id } });
    if (!rol) {
      throw new HttpError(404, `No existe el rol con id ${id}.`);
    }
    Object.assign(rol, data);
    const updated = await repo.save(rol);
    return RolMapper.toResponse(updated);
  }

  async remove(id: number): Promise<{ deleted: boolean; id: number }> {
    const repo = await this.getRepo();
    const rol = await repo.findOne({ where: { idRol: id } });
    if (!rol) {
      throw new HttpError(404, `No existe el rol con id ${id}.`);
    }
    await repo.remove(rol);
    return { deleted: true, id };
  }
}

export const rolService = new RolService();
