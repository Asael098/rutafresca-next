import { Repository } from 'typeorm';
import { z } from 'zod';
import { getDataSource } from '@/data-source';
import { Producto } from '@/entities/producto.entity';
import { HttpError } from '@/lib/http-error';
import {
  ProductoConProductorResponseDto,
  ProductoConTipoResponseDto,
  ProductoDetalleCompletoResponseDto,
  ProductoMapper,
  ProductoResponseDto,
} from '@/mappers/producto.mapper';

export const createProductoSchema = z.object({
  idProductor: z.coerce.number().int().positive(),
  idTipoProducto: z.coerce.number().int().positive(),
  nombre: z.string().trim().min(1).max(100),
  descripcion: z.string().trim().max(255).nullable().optional(),
  precioUnitario: z.coerce.number().nonnegative(),
  unidadMedida: z.string().trim().min(1).max(20),
  activo: z.union([z.literal(0), z.literal(1)]).optional().default(1),
});

export const updateProductoSchema = createProductoSchema.partial();

export class ProductoService {
  constructor(private readonly injectedRepo?: Repository<Producto>) {}

  private async getRepo(): Promise<Repository<Producto>> {
    if (this.injectedRepo) return this.injectedRepo;
    const ds = await getDataSource();
    return ds.getRepository<Producto>('PRODUCTO');
  }

  async findAll(): Promise<ProductoResponseDto[]> {
    const repo = await this.getRepo();
    const productos = await repo.find({ order: { idProducto: 'ASC' } });
    return ProductoMapper.toResponseList(productos);
  }

  async findById(id: number): Promise<ProductoResponseDto> {
    const repo = await this.getRepo();
    const producto = await repo.findOne({ where: { idProducto: id } });
    if (!producto) {
      throw new HttpError(404, `No existe el producto con id ${id}.`);
    }
    return ProductoMapper.toResponse(producto);
  }

  async create(input: unknown): Promise<ProductoResponseDto> {
    const data = createProductoSchema.parse(input);
    const repo = await this.getRepo();
    const entity = repo.create(data);
    const saved = await repo.save(entity);
    return ProductoMapper.toResponse(saved);
  }

  async update(id: number, input: unknown): Promise<ProductoResponseDto> {
    const data = updateProductoSchema.parse(input);
    const repo = await this.getRepo();
    const producto = await repo.findOne({ where: { idProducto: id } });
    if (!producto) {
      throw new HttpError(404, `No existe el producto con id ${id}.`);
    }
    Object.assign(producto, data);
    const updated = await repo.save(producto);
    return ProductoMapper.toResponse(updated);
  }

  async remove(id: number): Promise<{ deleted: boolean; id: number }> {
    const repo = await this.getRepo();
    const producto = await repo.findOne({ where: { idProducto: id } });
    if (!producto) {
      throw new HttpError(404, `No existe el producto con id ${id}.`);
    }
    await repo.remove(producto);
    return { deleted: true, id };
  }

  /**
   * INNER JOIN #3: PRODUCTO INNER JOIN TIPO_PRODUCTO
   */
  async findAllWithTipo(): Promise<ProductoConTipoResponseDto[]> {
    const repo = await this.getRepo();
    const productos = await repo
      .createQueryBuilder('producto')
      .innerJoinAndSelect('producto.tipoProducto', 'tipoProducto')
      .orderBy('producto.idProducto', 'ASC')
      .getMany();

    if (!productos || productos.length === 0) {
      throw new HttpError(
        404,
        'No se encontraron productos con tipo de producto asociado.',
      );
    }

    return ProductoMapper.toResponseWithTipoList(productos);
  }

  /**
   * INNER JOIN #4: PRODUCTO INNER JOIN PRODUCTOR
   */
  async findAllWithProductor(): Promise<ProductoConProductorResponseDto[]> {
    const repo = await this.getRepo();
    const productos = await repo
      .createQueryBuilder('producto')
      .innerJoinAndSelect('producto.productor', 'productor')
      .orderBy('producto.idProducto', 'ASC')
      .getMany();

    if (!productos || productos.length === 0) {
      throw new HttpError(
        404,
        'No se encontraron productos con productor asociado.',
      );
    }

    return ProductoMapper.toResponseWithProductorList(productos);
  }

  /**
   * INNER JOIN #5: PRODUCTO INNER JOIN PRODUCTOR INNER JOIN TIPO_PRODUCTO
   */
  async findDetalleCompleto(): Promise<ProductoDetalleCompletoResponseDto[]> {
    const repo = await this.getRepo();
    const productos = await repo
      .createQueryBuilder('producto')
      .innerJoinAndSelect('producto.productor', 'productor')
      .innerJoinAndSelect('producto.tipoProducto', 'tipoProducto')
      .orderBy('producto.idProducto', 'ASC')
      .getMany();

    if (!productos || productos.length === 0) {
      throw new HttpError(
        404,
        'No se encontró el catálogo completo de productos.',
      );
    }

    return ProductoMapper.toDetalleCompletoList(productos);
  }
}

export const productoService = new ProductoService();
