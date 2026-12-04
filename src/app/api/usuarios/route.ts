import { NextRequest, NextResponse } from 'next/server';
import { handleApiError } from '@/lib/http-error';
import { usuarioService } from '@/services/usuario.service';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const usuarios = await usuarioService.findAll();
    return NextResponse.json(usuarios);
  } catch (error) {
    return handleApiError(error);
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const created = await usuarioService.create(body);
    return NextResponse.json(created, { status: 201 });
  } catch (error) {
    return handleApiError(error);
  }
}
