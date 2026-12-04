import { Repository } from 'typeorm';
import { z } from 'zod';
import { getDataSource } from '@/data-source';
import { Productor } from '@/entities/productor.entity';
import { HttpError } from '@/lib/http-error';
import {
  ProductorConUsuarioResponseDto,
  ProductorMapper,
  ProductorResponseDto,
} from '@/mappers/productor.mapper';

export const createProductorSchema = z.object({
  idZona: z.coerce.number().int().positive(),
  idUsuario: z.coerce.number().int().positive(),
  nombre: z.string().trim().min(1).max(100),
  contacto: z.string().trim().max(100).nullable().optional(),
  telefono: z.string().trim().max(20).nullable().optional(),
  direccion: z.string().trim().max(255).nullable().optional(),
  activo: z.union([z.literal(0), z.literal(1)]).optional().default(1),
});

export const updateProductorSchema = createProductorSchema.partial();

export class ProductorService {
  constructor(private readonly injectedRepo?: Repository<Productor>) {}

  private async getRepo(): Promise<Repository<Productor>> {
    if (this.injectedRepo) return this.injectedRepo;
    const ds = await getDataSource();
    return ds.getRepository<Productor>('PRODUCTOR');
  }

  async findAll(): Promise<ProductorResponseDto[]> {
    const repo = await this.getRepo();
    const productores = await repo.find({ order: { idProductor: 'ASC' } });
    return ProductorMapper.toResponseList(productores);
  }

  async findById(id: number): Promise<ProductorResponseDto> {
    const repo = await this.getRepo();
    const productor = await repo.findOne({ where: { idProductor: id } });
    if (!productor) {
      throw new HttpError(404, `No existe el productor con id ${id}.`);
    }
    return ProductorMapper.toResponse(productor);
  }

  async create(input: unknown): Promise<ProductorResponseDto> {
    const data = createProductorSchema.parse(input);
    const repo = await this.getRepo();
    const entity = repo.create(data);
    const saved = await repo.save(entity);
    return ProductorMapper.toResponse(saved);
  }

  async update(id: number, input: unknown): Promise<ProductorResponseDto> {
    const data = updateProductorSchema.parse(input);
    const repo = await this.getRepo();
    const productor = await repo.findOne({ where: { idProductor: id } });
    if (!productor) {
      throw new HttpError(404, `No existe el productor con id ${id}.`);
    }
    Object.assign(productor, data);
    const updated = await repo.save(productor);
    return ProductorMapper.toResponse(updated);
  }

  async remove(id: number): Promise<{ deleted: boolean; id: number }> {
    const repo = await this.getRepo();
    const productor = await repo.findOne({ where: { idProductor: id } });
    if (!productor) {
      throw new HttpError(404, `No existe el productor con id ${id}.`);
    }
    await repo.remove(productor);
    return { deleted: true, id };
  }

  /**
   * INNER JOIN #2: PRODUCTOR INNER JOIN USUARIO INNER JOIN ROL
   * Devuelve productores con los datos de su cuenta y rol (sin contraseña).
   */
  async findAllWithUsuarioYRol(): Promise<ProductorConUsuarioResponseDto[]> {
    const repo = await this.getRepo();
    const productores = await repo
      .createQueryBuilder('productor')
      .innerJoinAndSelect('productor.usuario', 'usuario')
      .innerJoinAndSelect('usuario.rol', 'rol')
      .orderBy('productor.idProductor', 'ASC')
      .getMany();

    if (!productores || productores.length === 0) {
      throw new HttpError(
        404,
        'No se encontraron productores con cuenta de usuario asociada.',
      );
    }

    return ProductorMapper.toResponseWithUsuarioList(productores);
  }
}

export const productorService = new ProductorService();
