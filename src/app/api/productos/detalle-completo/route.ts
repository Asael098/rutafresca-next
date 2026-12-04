import { NextResponse } from 'next/server';
import { handleApiError } from '@/lib/http-error';
import { productoService } from '@/services/producto.service';

export const dynamic = 'force-dynamic';

// INNER JOIN #5: PRODUCTO INNER JOIN PRODUCTOR INNER JOIN TIPO_PRODUCTO
export async function GET() {
  try {
    const data = await productoService.findDetalleCompleto();
    return NextResponse.json(data);
  } catch (error) {
    return handleApiError(error);
  }
}
