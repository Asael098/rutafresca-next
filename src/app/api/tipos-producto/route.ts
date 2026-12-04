import { NextRequest, NextResponse } from 'next/server';
import { handleApiError } from '@/lib/http-error';
import { tipoProductoService } from '@/services/tipo-producto.service';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const tipos = await tipoProductoService.findAll();
    return NextResponse.json(tipos);
  } catch (error) {
    return handleApiError(error);
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const created = await tipoProductoService.create(body);
    return NextResponse.json(created, { status: 201 });
  } catch (error) {
    return handleApiError(error);
  }
}
