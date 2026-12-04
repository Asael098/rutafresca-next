import { NextResponse } from 'next/server';
import { handleApiError } from '@/lib/http-error';
import { productorService } from '@/services/productor.service';

export const dynamic = 'force-dynamic';

// INNER JOIN #2: PRODUCTOR INNER JOIN USUARIO INNER JOIN ROL
export async function GET() {
  try {
    const data = await productorService.findAllWithUsuarioYRol();
    return NextResponse.json(data);
  } catch (error) {
    return handleApiError(error);
  }
}
