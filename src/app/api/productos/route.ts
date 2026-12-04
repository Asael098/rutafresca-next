import { NextRequest, NextResponse } from 'next/server';
import { handleApiError } from '@/lib/http-error';
import { productoService } from '@/services/producto.service';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const productos = await productoService.findAll();
    return NextResponse.json(productos);
  } catch (error) {
    return handleApiError(error);
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const created = await productoService.create(body);
    return NextResponse.json(created, { status: 201 });
  } catch (error) {
    return handleApiError(error);
  }
}
