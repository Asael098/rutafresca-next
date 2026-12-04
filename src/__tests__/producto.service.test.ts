import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { Repository } from 'typeorm';
import { Producto } from '@/entities/producto.entity';
import { HttpError } from '@/lib/http-error';
import { ProductoService } from '@/services/producto.service';

describe('ProductoService - INNER JOIN #3, #4 y #5', () => {
  const mockQueryBuilder = {
    innerJoinAndSelect: vi.fn().mockReturnThis(),
    orderBy: vi.fn().mockReturnThis(),
    getMany: vi.fn(),
  };

  const mockRepo = {
    createQueryBuilder: vi.fn(() => mockQueryBuilder),
  } as unknown as Repository<Producto>;

  let service: ProductoService;

  beforeEach(() => {
    vi.clearAllMocks();
    service = new ProductoService(mockRepo);
  });

  describe('findAllWithTipo (INNER JOIN #3)', () => {
    it('retorna productos unidos con tipo_producto (éxito)', async () => {
      mockQueryBuilder.getMany.mockResolvedValue([
        {
          idProducto: 1,
          nombre: 'Fresa Orgánica',
          descripcion: 'Caja de fresas',
          precioUnitario: 85.5,
          unidadMedida: 'Kg',
          activo: 1,
          tipoProducto: {
            idTipoProducto: 1,
            nombre: 'Fruta Fresca',
            vidaAnaquelHoras: 72,
            condicionTransporte: 'Refrigeración Media',
            tempMaxC: 12.0,
          },
        },
      ]);

      const result = await service.findAllWithTipo();

      expect(mockQueryBuilder.innerJoinAndSelect).toHaveBeenCalledWith(
        'producto.tipoProducto',
        'tipoProducto',
      );
      expect(result[0].tipoProducto.nombre).toBe('Fruta Fresca');
      expect(result[0].activo).toBe(true);
    });

    it('lanza HttpError 404 cuando no hay productos con tipo (error)', async () => {
      mockQueryBuilder.getMany.mockResolvedValue([]);

      await expect(service.findAllWithTipo()).rejects.toThrow(HttpError);
    });
  });

  describe('findAllWithProductor (INNER JOIN #4)', () => {
    it('retorna productos unidos con productor (éxito)', async () => {
      mockQueryBuilder.getMany.mockResolvedValue([
        {
          idProducto: 1,
          nombre: 'Fresa Orgánica',
          precioUnitario: 85.5,
          unidadMedida: 'Kg',
          activo: 1,
          productor: {
            idProductor: 1,
            nombre: 'Huerta Norte',
            contacto: 'Juan Perez',
            telefono: '5551112233',
            idZona: 1,
          },
        },
      ]);

      const result = await service.findAllWithProductor();

      expect(mockQueryBuilder.innerJoinAndSelect).toHaveBeenCalledWith(
        'producto.productor',
        'productor',
      );
      expect(result[0].productor.nombre).toBe('Huerta Norte');
    });

    it('lanza HttpError 404 cuando no hay productos con productor (error)', async () => {
      mockQueryBuilder.getMany.mockResolvedValue([]);

      await expect(service.findAllWithProductor()).rejects.toThrow(HttpError);
    });
  });

  describe('findDetalleCompleto (INNER JOIN #5)', () => {
    it('retorna productos unidos con productor y tipo_producto (éxito)', async () => {
      mockQueryBuilder.getMany.mockResolvedValue([
        {
          idProducto: 3,
          nombre: 'Queso Panela',
          descripcion: 'Queso fresco',
          precioUnitario: 120.0,
          unidadMedida: 'Kg',
          activo: 1,
          productor: {
            idProductor: 3,
            nombre: 'Quesos Centro',
            contacto: 'Luis Silva',
            telefono: '5553334455',
          },
          tipoProducto: {
            idTipoProducto: 3,
            nombre: 'Lácteos Artesanales',
            vidaAnaquelHoras: 48,
            condicionTransporte: 'Cadena de Frío Estricta',
            tempMaxC: 4.0,
          },
        },
      ]);

      const result = await service.findDetalleCompleto();

      expect(mockQueryBuilder.innerJoinAndSelect).toHaveBeenNthCalledWith(
        1,
        'producto.productor',
        'productor',
      );
      expect(mockQueryBuilder.innerJoinAndSelect).toHaveBeenNthCalledWith(
        2,
        'producto.tipoProducto',
        'tipoProducto',
      );
      expect(result[0]).toMatchObject({
        id: 3,
        nombre: 'Queso Panela',
        productor: { nombre: 'Quesos Centro' },
        tipoProducto: { nombre: 'Lácteos Artesanales', tempMaxC: 4.0 },
      });
    });

    it('lanza HttpError 404 cuando el catálogo completo está vacío (error)', async () => {
      mockQueryBuilder.getMany.mockResolvedValue([]);

      await expect(service.findDetalleCompleto()).rejects.toThrow(HttpError);
    });
  });
});
