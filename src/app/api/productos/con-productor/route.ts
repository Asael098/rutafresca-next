import { NextResponse } from 'next/server';
import { handleApiError } from '@/lib/http-error';
import { productoService } from '@/services/producto.service';

export const dynamic = 'force-dynamic';

// INNER JOIN #4: PRODUCTO INNER JOIN PRODUCTOR
export async function GET() {
  try {
    const data = await productoService.findAllWithProductor();
    return NextResponse.json(data);
  } catch (error) {
    return handleApiError(error);
  }
}
