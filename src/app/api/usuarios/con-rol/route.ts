import { NextResponse } from 'next/server';
import { handleApiError } from '@/lib/http-error';
import { usuarioService } from '@/services/usuario.service';

export const dynamic = 'force-dynamic';

// INNER JOIN #1: USUARIO INNER JOIN ROL
export async function GET() {
  try {
    const data = await usuarioService.findAllWithRol();
    return NextResponse.json(data);
  } catch (error) {
    return handleApiError(error);
  }
}
