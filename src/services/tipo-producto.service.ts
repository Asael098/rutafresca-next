import { Repository } from 'typeorm';
import { z } from 'zod';
import { getDataSource } from '@/data-source';
import { TipoProducto } from '@/entities/tipo-producto.entity';
import { HttpError } from '@/lib/http-error';
import {
  TipoProductoMapper,
  TipoProductoResponseDto,
} from '@/mappers/tipo-producto.mapper';

export const createTipoProductoSchema = z.object({
  nombre: z.string().trim().min(1).max(50),
  vidaAnaquelHoras: z.coerce.number().int().positive(),
  condicionTransporte: z.string().trim().min(1).max(100),
  tempMaxC: z.coerce.number().nullable().optional(),
});

export const updateTipoProductoSchema = createTipoProductoSchema.partial();

export class TipoProductoService {
  constructor(private readonly injectedRepo?: Repository<TipoProducto>) {}

  private async getRepo(): Promise<Repository<TipoProducto>> {
    if (this.injectedRepo) return this.injectedRepo;
    const ds = await getDataSource();
    return ds.getRepository<TipoProducto>('TIPO_PRODUCTO');
  }

  async findAll(): Promise<TipoProductoResponseDto[]> {
    const repo = await this.getRepo();
    const tipos = await repo.find({ order: { idTipoProducto: 'ASC' } });
    return TipoProductoMapper.toResponseList(tipos);
  }

  async findById(id: number): Promise<TipoProductoResponseDto> {
    const repo = await this.getRepo();
    const tipo = await repo.findOne({ where: { idTipoProducto: id } });
    if (!tipo) {
      throw new HttpError(404, `No existe el tipo de producto con id ${id}.`);
    }
    return TipoProductoMapper.toResponse(tipo);
  }

  async create(input: unknown): Promise<TipoProductoResponseDto> {
    const data = createTipoProductoSchema.parse(input);
    const repo = await this.getRepo();
    const entity = repo.create(data);
    const saved = await repo.save(entity);
    return TipoProductoMapper.toResponse(saved);
  }

  async update(id: number, input: unknown): Promise<TipoProductoResponseDto> {
    const data = updateTipoProductoSchema.parse(input);
    const repo = await this.getRepo();
    const tipo = await repo.findOne({ where: { idTipoProducto: id } });
    if (!tipo) {
      throw new HttpError(404, `No existe el tipo de producto con id ${id}.`);
    }
    Object.assign(tipo, data);
    const updated = await repo.save(tipo);
    return TipoProductoMapper.toResponse(updated);
  }

  async remove(id: number): Promise<{ deleted: boolean; id: number }> {
    const repo = await this.getRepo();
    const tipo = await repo.findOne({ where: { idTipoProducto: id } });
    if (!tipo) {
      throw new HttpError(404, `No existe el tipo de producto con id ${id}.`);
    }
    await repo.remove(tipo);
    return { deleted: true, id };
  }
}

export const tipoProductoService = new TipoProductoService();
